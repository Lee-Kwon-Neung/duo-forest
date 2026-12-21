<%@ page contentType="text/plain;charset=UTF-8" import="java.sql.*,java.util.Properties,java.nio.file.*,java.time.*,java.net.URLEncoder" trimDirectiveWhitespaces="true" %><%
response.setHeader("Cache-Control","private,no-store");
request.setCharacterEncoding("UTF-8");
if(!"POST".equals(request.getMethod())){response.setStatus(405);return;}
String key=Files.readString(Paths.get(application.getRealPath("/WEB-INF/invite"))).trim();
if(key.isEmpty()||!key.equals(request.getHeader("X-Key"))){response.setStatus(403);return;}
String date=LocalDate.now(ZoneId.of("Asia/Seoul")).toString(),op=request.getParameter("op");
try {
 Properties dbProps=new Properties();
 try(java.io.InputStream f=application.getResourceAsStream("/WEB-INF/duo-db.properties")){dbProps.load(f);}
 Driver driver=(Driver)Class.forName("org.mariadb.jdbc.Driver").getConstructor().newInstance();
 try(Connection db=driver.connect("__DUO_LOCAL_JDBC__",dbProps)){
 if("save".equals(op)||"remove".equals(op)){
  String day=request.getParameter("date"),person=request.getParameter("person"),value=request.getParameter("answer");
  boolean save="save".equals(op);
  if(person==null||!person.matches("[01]")||day==null||!day.matches("[0-9]{4}-[0-9]{2}-[0-9]{2}")||save&&(value==null||value.isBlank()||value.length()>500)){response.setStatus(400);return;}
  if(save&&!date.equals(day)){response.setStatus(409);return;}
  try(PreparedStatement ps=db.prepareStatement(save?"INSERT INTO home_answers(answered_on,person,answer) VALUES(?,?,?) ON DUPLICATE KEY UPDATE answer=VALUES(answer)":"DELETE FROM home_answers WHERE answered_on=? AND person=?")){
   ps.setString(1,day);ps.setInt(2,Integer.parseInt(person));if(save)ps.setString(3,value.trim());ps.executeUpdate();
  }
 }
 int pageNo="history".equals(op)?Integer.parseInt(request.getParameter("page")):0;
 if(pageNo<0||pageNo>100000){response.setStatus(400);return;}
 StringBuilder text=new StringBuilder(date);
 try(PreparedStatement ps=db.prepareStatement("history".equals(op)?"SELECT answered_on,person,answer FROM home_answers ORDER BY answered_on DESC,person LIMIT 21 OFFSET ?":"SELECT answered_on,person,answer FROM home_answers WHERE answered_on=? ORDER BY person")){
 if("history".equals(op))ps.setInt(1,pageNo*20);else ps.setString(1,date);
 try(ResultSet rs=ps.executeQuery()){while(rs.next())text.append("\n").append(rs.getString(1)).append(" ").append(rs.getInt(2)).append(" ").append(URLEncoder.encode(rs.getString(3),"UTF-8"));}
 }
 out.print(text);
 }
}catch(NumberFormatException e){response.setStatus(400);}catch(Exception e){application.log("Home answers unavailable",e);response.setStatus(503);}
%>
