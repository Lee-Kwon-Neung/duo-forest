<%@ page contentType="application/json; charset=UTF-8" import="java.sql.*,java.util.Properties,java.nio.file.*,java.io.*,java.nio.charset.StandardCharsets" trimDirectiveWhitespaces="true" session="false" %>
<%
response.setHeader("Cache-Control","no-store");
if(!"POST".equals(request.getMethod())||!"1".equals(request.getHeader("X-Duo"))){response.setStatus(403);return;}
String secret=Files.readString(Paths.get(application.getRealPath("/WEB-INF/invite"))).trim();
if(secret.isEmpty()||!secret.equals(request.getHeader("X-Key"))){response.setStatus(403);return;}
String slot=request.getHeader("X-Slot"),op=request.getHeader("X-Action");
if(slot==null||!slot.matches("lion|rabbit|check")||op==null||!op.matches("save|read|probe")){response.setStatus(400);return;}
Properties props=new Properties();
try(InputStream in=application.getResourceAsStream("/WEB-INF/duo-db.properties")){props.load(in);}
try{
Driver driver=(Driver)Class.forName("org.mariadb.jdbc.Driver").getConstructor().newInstance();
try(Connection c=driver.connect("__DUO_LOCAL_JDBC__",props)){
if("probe".equals(op)){out.print("{}");return;}
if("save".equals(op)){
long rev;try{rev=Long.parseLong(request.getHeader("X-Rev"));}catch(Exception bad){response.setStatus(400);return;}
byte[] bytes=request.getInputStream().readNBytes(3145729);
if(bytes.length>3145728){response.setStatus(413);return;}
String json=new String(bytes,StandardCharsets.UTF_8);
try(PreparedStatement p=c.prepareStatement("SELECT JSON_VALID(?),JSON_TYPE(JSON_EXTRACT(?,'$.folk')),JSON_TYPE(JSON_EXTRACT(?,'$.land'))")){
for(int i=1;i<=3;i++)p.setString(i,json);
try(ResultSet rs=p.executeQuery()){if(!rs.next()||rs.getInt(1)!=1||!"ARRAY".equals(rs.getString(2))||!"ARRAY".equals(rs.getString(3))){response.setStatus(400);return;}}}
try(PreparedStatement p=c.prepareStatement(rev==0?"INSERT INTO forest_snapshots(body,slot,rev) VALUES (?,?,1)":"UPDATE forest_snapshots SET previous=body,body=?,rev=rev+1 WHERE slot=? AND rev=?")){
p.setBytes(1,bytes);p.setString(2,slot);if(rev!=0)p.setLong(3,rev);
if(p.executeUpdate()!=1){response.setStatus(409);return;}
}catch(SQLException conflict){if(conflict.getErrorCode()==1062){response.setStatus(409);return;}throw conflict;}
out.print("{\"rev\":"+(rev+1)+"}");return;
}
try(PreparedStatement p=c.prepareStatement("SELECT rev,body FROM forest_snapshots WHERE slot=?")){
p.setString(1,slot);try(ResultSet rs=p.executeQuery()){
if(!rs.next()){out.print("{\"rev\":0}");return;}
out.print("{\"rev\":"+rs.getLong(1)+",\"world\":"+new String(rs.getBytes(2),StandardCharsets.UTF_8)+"}");}}
}
}catch(Exception ex){application.log("Forest storage unavailable",ex);response.setStatus(503);out.print("{}");}
%>
