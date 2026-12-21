<%@ page contentType="application/json; charset=UTF-8" import="java.sql.*,java.util.Properties,java.nio.file.*" trimDirectiveWhitespaces="true" %>
<%!
int field(jakarta.servlet.http.HttpServletRequest req,String key,int limit){
 int n=Integer.parseInt(req.getParameter(key));
 if(n<0||n>limit)throw new IllegalArgumentException();
 return n;
}
%><%
response.setHeader("Cache-Control","no-store");
if(!"POST".equals(request.getMethod())){response.setStatus(405);out.print("{}");return;}
String key=Files.readString(Paths.get(application.getRealPath("/WEB-INF/invite"))).trim();
if(key.isEmpty()||!key.equals(request.getHeader("X-Key"))){response.setStatus(403);out.print("{}");return;}
try{
 synchronized(application){
 Path dir=Paths.get(application.getRealPath("/WEB-INF/score-journal")); Files.createDirectories(dir);
 String id=request.getParameter("id");
 if(id!=null){
 int player=field(request,"p",1),hero=field(request,"h",1),lvl=field(request,"lv",999),bosses=field(request,"b",10),kills=field(request,"k",1000000),seconds=field(request,"s",604800),result=field(request,"o",2);
 if(!id.matches("[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}")||lvl<1||kills<bosses||(bosses==10)!=(result==1))throw new IllegalArgumentException();

 Path path=dir.resolve(id+".txt");
 if(!Files.exists(path)){
 Path tmp=Files.createTempFile(dir,"run",".tmp");
 try{
 Files.writeString(tmp,player+","+hero+","+lvl+","+bosses+","+kills+","+seconds+","+result+","+System.currentTimeMillis());
 Files.move(tmp,path,StandardCopyOption.ATOMIC_MOVE);
 }finally{Files.deleteIfExists(tmp);}
 }
 }
 int offset=id==null?field(request,"offset",10000000):0,filter=id==null?field(request,"player",2):2;
 try{
 Properties dbProps=new Properties();
 try(java.io.InputStream f=application.getResourceAsStream("/WEB-INF/duo-db.properties")){dbProps.load(f);}
 Driver driver=(Driver)Class.forName("org.mariadb.jdbc.Driver").getConstructor().newInstance();
 try(Connection db=driver.connect("__DUO_LOCAL_JDBC__",dbProps)){

 try(DirectoryStream<Path> pending=Files.newDirectoryStream(dir,"*.txt");
 PreparedStatement ps=db.prepareStatement("INSERT INTO two_runs(run_id,player,hero,lvl,bosses,kills,seconds_played,outcome,ended) VALUES(?,?,?,?,?,?,?,?,TIMESTAMPADD(MICROSECOND,?, '1970-01-01 00:00:00')) ON DUPLICATE KEY UPDATE run_id=run_id")){
 for(Path path:pending){
 String uid=path.getFileName().toString().substring(0,36);
 Path mark=dir.resolve(uid+".ok");if(Files.exists(mark))continue;
 String[] row=Files.readString(path).split(",");
 ps.setString(1,uid);for(int i=0;i<7;i++)ps.setInt(i+2,Integer.parseInt(row[i]));
 ps.setLong(9,Long.parseLong(row[7])*1000L);ps.executeUpdate();Files.createFile(mark);
 }}
 if(id!=null){out.print("{\"saved\":true}");return;}
 StringBuilder json=new StringBuilder("{\"rank\":[");
 try(Statement st=db.createStatement();ResultSet rs=st.executeQuery("SELECT player,MAX(IF(outcome<>2,score,NULL)),COUNT(*),SUM(outcome=1),SUM(outcome=2),SUM(kills) FROM two_runs GROUP BY player ORDER BY 2 DESC,player")){
 while(rs.next()){
 if(!rs.isFirst())json.append(",");
 json.append("[").append(rs.getInt(1)).append(",").append(rs.getString(2));
 for(int i=3;i<=6;i++)json.append(",").append(rs.getLong(i));
 json.append("]");}}
 json.append("],\"history\":[");
 try(PreparedStatement ps=db.prepareStatement("SELECT player,hero,lvl,bosses,kills,seconds_played,outcome,score,DATE_FORMAT(ended+INTERVAL 9 HOUR,'%Y-%m-%d %H:%i') FROM two_runs WHERE (?=2 OR player=?) ORDER BY ended DESC,run_id LIMIT 11 OFFSET ?")){
 ps.setInt(1,filter);ps.setInt(2,filter);ps.setInt(3,offset);
 try(ResultSet rs=ps.executeQuery()){
 while(rs.next()){
 if(!rs.isFirst())json.append(",");
 json.append("[");
 for(int i=1;i<=8;i++)json.append(rs.getInt(i)).append(",");
 json.append("\"").append(rs.getString(9)).append("\"]");}}}
 out.print(json.append("]}").toString());
 }

 }catch(SQLException unavailable){
 if(id!=null){response.setStatus(202);out.print("{\"saved\":true,\"pending\":true}");return;}
 java.util.List<long[]> rows=new java.util.ArrayList<>();
 long[][] totals={{0,-1,0,0,0,0},{1,-1,0,0,0,0}};
 try(DirectoryStream<Path> files=Files.newDirectoryStream(dir,"*.txt")){
 for(Path path:files){
 long[] r=java.util.Arrays.stream(Files.readString(path).split(",")).mapToLong(Long::parseLong).toArray();
 long[] t=totals[(int)r[0]]; t[2]++;t[5]+=r[4];
 if(r[6]==1)t[3]++;if(r[6]==2)t[4]++;else t[1]=Math.max(t[1],points(r));
 if(filter==2||filter==r[0])rows.add(r);
 }}
 rows.sort((a,b)->Long.compare(b[7],a[7]));
 java.util.Arrays.sort(totals,(a,b)->Long.compare(b[1],a[1]));
 java.util.StringJoiner rank=new java.util.StringJoiner(","),history=new java.util.StringJoiner(",");
 for(long[] t:totals)if(t[2]>0)rank.add(java.util.Arrays.toString(t).replace("-1","null"));
 java.time.format.DateTimeFormatter fmt=java.time.format.DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm").withZone(java.time.ZoneId.of("Asia/Seoul"));
 for(int i=offset;i<Math.min(offset+11,rows.size());i++){
 long[] r=rows.get(i);String date=fmt.format(java.time.Instant.ofEpochMilli(r[7]));r[7]=points(r);
 history.add(java.util.Arrays.toString(r).replace("]",",\""+date+"\"]"));
 }
 out.print("{\"pending\":true,\"rank\":["+rank+"],\"history\":["+history+"]}");
 }
 }
}catch(IllegalArgumentException e){response.setStatus(400);out.print("{}");}
catch(Exception e){application.log("TWO records unavailable",e);response.setStatus(503);out.print("{}");}
%>
<%! long points(long[] r){return r[3]*10000+r[4]*10+(r[6]==1?Math.max(0,3600-r[5]):0);} %>