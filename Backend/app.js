import e from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import RoutesMaterias from "./src/Routes/Materias.js"
import Routestareas from "./src/Routes/tarea.js"
import RouteCategoriaTarea from './src/Routes/CategoriaTareas.js'
import RoutesEstudiantes from './src/Routes/Estudiantes.js'
import Routerprofesores from "./src/Routes/Profesores.js";
import RegistrarEstudiantes from "./src/Routes/RegistrarEstudiante.js";
import routerLogin from "./src/Routes/LoginEstudiantes.js";
import routerLogout from "./src/Routes/Logout.js";
import routerProfesor from "./src/Routes/RegisterProfesor.js";
import RouterLoginProfe from './src/Routes/LoginProfes.js'

const app = e();
app.use(
    cors({
        origin:["http://localhost:5173", "http://localhost:5174"],
        credentials:true,
    })
);

app.use(cookieParser());
app.use(e.json());

app.use("/api/Materias", RoutesMaterias);
app.use("/api/Tareas", Routestareas);
app.use("/api/CategoriaTareas", RouteCategoriaTarea);
app.use("/api/Estudiantes",RoutesEstudiantes);
app.use("/api/Profesores",Routerprofesores);
app.use("/api/RegistrarEstudiante", RegistrarEstudiantes)
app.use("/api/Login", routerLogin)
app.use("/api/logout", routerLogout);
app.use("/api/RegistrarProfesor",routerProfesor)
app.use("/api/LoginProfe",RouterLoginProfe)

export default app;
