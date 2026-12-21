<%@ page contentType="application/json;charset=UTF-8" import="java.nio.file.*,java.util.*,java.io.*" trimDirectiveWhitespaces="true" %><%
response.setHeader("Cache-Control","no-store");
Path root=Paths.get(application.getRealPath("/WEB-INF")),file=root.resolve("nest.properties");
if(!"POST".equals(request.getMethod())||!Files.readString(root.resolve("invite")).trim().equals(request.getHeader("X-Key"))){response.setStatus(403);return;}
String tab=request.getParameter("tab"),me=request.getParameter("me"),op=request.getParameter("op"),v=request.getParameter("v");
if(tab==null||!tab.matches("[a-z0-9]{6,50}")||me==null||!me.matches("[01x]")||v==null||v.length()>700||op==null){response.setStatus(400);return;}
synchronized(application){
 long now=System.currentTimeMillis();
 Map<String,Long> beats=(Map<String,Long>)application.getAttribute("nest.live");
 if(beats==null){beats=new HashMap<>();application.setAttribute("nest.live",beats);}
 beats.entrySet().removeIf(e->e.getValue()<now-14000);
 beats.remove("0"+tab);beats.remove("1"+tab);
 if(!me.equals("x")&&!op.equals("bye"))beats.put(me+tab,now);
 Properties p=new Properties();
 if(Files.exists(file))try(InputStream is=Files.newInputStream(file)){p.load(is);}
 boolean write=false;
 if(op.equals("profile")&&!me.equals("x")&&v.matches("[0-5],[0-6],([0-9]{2}-[0-9]{2})?")){p.setProperty("p"+me,v);write=true;}
 else if(op.equals("send")&&!me.equals("x")&&v.matches("[0-3]")){
 String to=me.equals("1")?"0":"1";
 long n=Long.parseLong(p.getProperty("count","0"))+1;
 p.setProperty("count",""+n);p.setProperty("e"+to,n+","+v+","+now);write=true;
 }
 else if(op.equals("layout")&&v.matches("[0-3](;[0-9],[0-9]{1,3},[0-9]{1,3}){0,14}")){
 if(!p.getProperty("rev","0").equals(request.getParameter("rev"))){response.setStatus(409);return;}
 p.setProperty("layout",v);p.setProperty("rev",""+(1+Long.parseLong(p.getProperty("rev","0"))));write=true;
 }
 else if(op.equals("look")&&v.matches("[01],[0-3]")){p.setProperty("skin"+v.charAt(0),v.substring(2));write=true;}
 else if(!op.equals("ping")&&!op.equals("bye")){response.setStatus(400);return;}
 if(write){Path tmp=root.resolve("nest.tmp");try(OutputStream os=Files.newOutputStream(tmp)){p.store(os,null);}Files.move(tmp,file,StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);}
 StringJoiner j=new StringJoiner(",","{","}");
 for(int i=0;i<2;i++){
 boolean live=false;for(String s:beats.keySet())if(s.startsWith(""+i))live=true;
 j.add("\"on"+i+"\":"+live);
 }
 for(String k:p.stringPropertyNames())j.add("\""+k+"\":\""+p.getProperty(k)+"\"");
 out.print(j.toString());
}
%>
