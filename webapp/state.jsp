<%@ page contentType="text/plain;charset=UTF-8" import="java.nio.file.*,java.util.*,java.net.*" trimDirectiveWhitespaces="true" %><%
response.setHeader("Cache-Control","no-store");
if (!"POST".equals(request.getMethod()) || !"1".equals(request.getHeader("X-Duo"))) {response.sendError(403);return;}
synchronized(application){
 Path dir=Paths.get(application.getRealPath("/WEB-INF"));
 Files.createDirectories(dir);
 Path key=dir.resolve("invite"), save=dir.resolve("pets.dat");
 if(!Files.exists(key))Files.writeString(key,UUID.randomUUID().toString());
 String code=Files.readString(key);
 if(!code.equals(request.getHeader("X-Key")) && !(!"1".equals(request.getHeader("X-Verify")) && InetAddress.getByName(request.getRemoteAddr()).isLoopbackAddress() && Set.of("127.0.0.1","localhost","::1","[::1]").contains(request.getServerName()))){response.setStatus(403);return;}
 response.setHeader("X-Key",code);
 String data=Files.exists(save)?Files.readString(save):"0\n";
 String ver=data.substring(0,data.indexOf('\n'));
 if(request.getHeader("X-Version")!=null){
 if(!ver.equals(request.getHeader("X-Version"))){response.setStatus(409);}
 else{
 if(request.getContentLengthLong()<1||request.getContentLengthLong()>65536){response.setStatus(400);return;}
 String body=new String(request.getInputStream().readAllBytes(),java.nio.charset.StandardCharsets.UTF_8);
 data=(Long.parseLong(ver)+1)+"\n"+body;
 Path tmp=dir.resolve("pets.tmp");
 Files.writeString(tmp,data);
 Files.move(tmp,save,StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
 }}
 out.print(data);
}
%>
