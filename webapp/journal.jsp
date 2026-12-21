<%@ page contentType="text/plain;charset=UTF-8" import="java.nio.file.*,java.util.*,java.util.stream.*" trimDirectiveWhitespaces="true" %><%
response.setHeader("Cache-Control","private, no-store");
response.setHeader("X-Content-Type-Options","nosniff");
Path root=Paths.get(application.getRealPath("/WEB-INF")),key=root.resolve("invite");
if(!"POST".equals(request.getMethod())||!Files.exists(key)||!Files.readString(key).trim().equals(request.getHeader("X-Key"))){response.setStatus(403);return;}
Path dir=Files.createDirectories(root.resolve("journal"));
String op=request.getParameter("op"),id=request.getParameter("id");
if("list".equals(op)){
 try(Stream<Path> paths=Files.list(dir)){
 for(Path p:paths.filter(x->x.toString().endsWith(".txt")).collect(Collectors.toList())){
 try{out.println(p.getFileName().toString().replace(".txt","")+" "+Files.readString(p));}catch(NoSuchFileException ignored){}
 }}
 return;
}
if("add".equals(op)){
 if(request.getContentLengthLong()<1||request.getContentLengthLong()>12582912){response.setStatus(413);return;}
 String[] payload=new String(request.getInputStream().readAllBytes(),java.nio.charset.StandardCharsets.UTF_8).split("\n",2);
 if(payload[0].length()>18000||!payload[0].startsWith("{")||payload[0].contains("\r")){response.setStatus(400);return;}
 String uuid=UUID.randomUUID().toString();
 if(payload.length==2){
 if(!(payload[1].startsWith("data:image/jpeg;base64,")||payload[1].startsWith("data:image/png;base64,")||payload[1].startsWith("data:image/webp;base64,"))){response.setStatus(400);return;}
 Files.writeString(dir.resolve(uuid+".img"),payload[1],StandardOpenOption.CREATE_NEW);
 }
 Path temp=dir.resolve(uuid+".tmp");
 Files.writeString(temp,payload[0],StandardOpenOption.CREATE_NEW);
 Files.move(temp,dir.resolve(uuid+".txt"),StandardCopyOption.ATOMIC_MOVE);
 out.print(uuid);return;
}
if("cover".equals(op)){out.print("data:image/png;base64,"+Base64.getEncoder().encodeToString(Files.readAllBytes(root.resolve("wedding.png"))));return;}
if(id==null||!id.matches("[0-9a-f-]{36}")){response.setStatus(400);return;}
if("remove".equals(op)){
 Files.deleteIfExists(dir.resolve(id+".txt"));Files.deleteIfExists(dir.resolve(id+".img"));return;
}
if("photo".equals(op)&&Files.exists(dir.resolve(id+".img"))){out.print(Files.readString(dir.resolve(id+".img")));return;}
response.setStatus(404);
%>
