import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";

// Mapeo de módulos reales que tienen endpoints en el API
const modulosDisponiblesAPI = ["/academias", "/cursos", "/paralelos"];

const cardsPorRol = {
    Director: [
        { titulo: "Academias", descripcion: "Gestionar academias y sedes", ruta: "/academias", icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
        { titulo: "Cursos", descripcion: "Crear, editar y eliminar cursos", ruta: "/cursos", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
        { titulo: "Paralelos", descripcion: "Gestionar paralelos y horarios", ruta: "/paralelos", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
        { titulo: "Usuarios", descripcion: "Visualización de personal", ruta: "/usuarios", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" }
    ],
    Secretaria: [
        { titulo: "Cursos", descripcion: "Ver cursos disponibles", ruta: "/cursos", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
        { titulo: "Paralelos", descripcion: "Ver horarios y secciones", ruta: "/paralelos", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
        { titulo: "Matrículas", descripcion: "Registrar matrículas (vía Admin)", ruta: "#", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
        { titulo: "Estudiantes", descripcion: "Gestionar estudiantes (vía Admin)", ruta: "#", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
        { titulo: "Pagos", descripcion: "Comprobantes (vía Admin)", ruta: "#", icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" },
    ],
    Docente: [
        { titulo: "Cursos Asignados", descripcion: "Ver mis cursos y paralelos", ruta: "/cursos", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
        { titulo: "Asistencia", descripcion: "Registrar asistencia (vía Admin)", ruta: "#", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
        { titulo: "Calificaciones", descripcion: "Ingresar calificaciones (vía Admin)", ruta: "#", icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
    ],
    Estudiante: [
        { titulo: "Cursos Matriculados", descripcion: "Ver mis cursos (vía Admin)", ruta: "#", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
        { titulo: "Calificaciones", descripcion: "Consultar notas (vía Admin)", ruta: "#", icon: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
        { titulo: "Pagos", descripcion: "Ver comprobantes (vía Admin)", ruta: "#", icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" },
    ],
    Representante: [
        { titulo: "Representados", descripcion: "Estudiantes a mi cargo (vía Admin)", ruta: "#", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
        { titulo: "Notificaciones", descripcion: "Ver notificaciones (vía Admin)", ruta: "#", icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" },
    ],
};

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const grupoPrincipal = user?.grupos?.[0] || "Sin rol";
    const cards = cardsPorRol[grupoPrincipal] || [];

    return (
        <div className="space-y-8 animate-slideDown">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-lg p-8 text-white relative overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
                
                <div className="relative z-10">
                    <h1 className="text-3xl font-bold mb-2">Panel de {grupoPrincipal}</h1>
                    <p className="text-blue-100 max-w-xl">
                        Bienvenido al sistema integrado de gestión. Desde aquí podrás acceder a todos los módulos y herramientas que tu rol permite.
                    </p>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-4 px-1">Módulos Disponibles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {cards.map((card, index) => {
                        const isAvailable = modulosDisponiblesAPI.includes(card.ruta) || card.ruta === "/usuarios";
                        const isDisabled = card.ruta === "#";

                        return (
                            <div 
                                key={index}
                                onClick={() => !isDisabled && navigate(card.ruta)}
                                className={`
                                    bg-white rounded-xl border p-5 transition-all duration-200 group
                                    ${isDisabled 
                                        ? 'border-gray-200 opacity-60 cursor-not-allowed' 
                                        : 'border-gray-200 hover:border-blue-500 hover:shadow-md cursor-pointer'
                                    }
                                `}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <div className={`
                                        w-10 h-10 rounded-lg flex items-center justify-center
                                        ${isDisabled ? 'bg-gray-100 text-gray-400' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors'}
                                    `}>
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
                                        </svg>
                                    </div>
                                    {!isAvailable && (
                                        <Badge variant="gray" className="text-[10px]">Admin</Badge>
                                    )}
                                </div>
                                <h3 className="text-base font-bold text-gray-900 mb-1">{card.titulo}</h3>
                                <p className="text-sm text-gray-500 line-clamp-2">{card.descripcion}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* User Details Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                            {user?.username?.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <CardTitle>Información de Sesión</CardTitle>
                            <p className="text-sm text-gray-500">Detalles de tu cuenta actual</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Nombre de Usuario</p>
                            <p className="text-base font-semibold text-gray-900">{user?.username}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Correo Electrónico</p>
                            <p className="text-base font-semibold text-gray-900">{user?.email}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Rol Principal</p>
                            <Badge variant="blue">{grupoPrincipal}</Badge>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-1">Permisos de Sistema</p>
                            <p className="text-base font-semibold text-gray-900">{user?.permisos?.length || 0} asignados</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}