import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export default function Usuarios() {
    return (
        <div className="space-y-6 animate-slideDown max-w-4xl mx-auto">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Administración de Usuarios</h1>
                    <p className="text-sm text-gray-500 mt-1">Gestión centralizada de personal y cuentas</p>
                </div>
            </div>

            <Card className="border-blue-100 bg-blue-50/30">
                <CardHeader className="bg-transparent border-b-0 pb-0 pt-8">
                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                    <CardTitle className="text-2xl text-blue-900">Gestión Segura de Cuentas</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                    <p className="text-blue-800/80 mb-6 leading-relaxed max-w-2xl">
                        Por razones de seguridad y para mantener la integridad de los roles, permisos y jerarquías del sistema, la administración completa de usuarios (Docentes, Estudiantes, Secretarias y Representantes) se realiza de forma exclusiva a través del <strong>Panel de Administración Principal (Django Admin)</strong>.
                    </p>
                    
                    <div className="bg-white rounded-xl p-5 border border-blue-100 shadow-sm mb-8">
                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            ¿Qué puedes hacer en el panel de administración?
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-600 ml-7 list-disc">
                            <li>Crear nuevas cuentas de usuario y asignar contraseñas.</li>
                            <li>Asignar roles predefinidos (Director, Docente, Estudiante, etc.).</li>
                            <li>Gestionar inscripciones y datos personales sensibles.</li>
                            <li>Revisar los registros de auditoría y accesos del sistema.</li>
                        </ul>
                    </div>

                    <Button 
                        variant="primary" 
                        size="lg"
                        onClick={() => window.open('http://127.0.0.1:8000/admin/', '_blank')}
                    >
                        Abrir Panel de Administración
                        <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}