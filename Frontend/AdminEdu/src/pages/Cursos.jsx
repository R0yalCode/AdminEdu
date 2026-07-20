import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { Alert } from "../components/ui/Alert";
import { Badge } from "../components/ui/Badge";
import { ConfirmModal } from "../components/ui/Modal";

export default function Cursos() {
    const { hasGroup } = useAuth();
    const navigate = useNavigate();

    const [cursos, setCursos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [cursoToDelete, setCursoToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const esDirector = hasGroup(["Director"]);

    useEffect(() => {
        cargarCursos();
    }, []);

    const cargarCursos = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await api.get("/cursos/");
            setCursos(response.data);
        } catch (err) {
            console.error("Error al cargar cursos:", err);
            setError("Error al cargar los cursos.");
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = (curso) => {
        setCursoToDelete(curso);
        setIsDeleteOpen(true);
    };

    const handleDelete = async () => {
        if (!cursoToDelete) return;

        try {
            setDeleting(true);
            setError("");
            await api.delete(`/cursos/${cursoToDelete.id}/`);
            setCursos(cursosActuales => cursosActuales.filter(c => c.id !== cursoToDelete.id));
            setIsDeleteOpen(false);
            setCursoToDelete(null);
        } catch (err) {
            console.error("Error al eliminar el curso:", err);
            setError("No se pudo eliminar el curso. Verifique si tiene paralelos asociados.");
            setIsDeleteOpen(false);
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <svg className="animate-spin h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-slideDown">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Gestión de Cursos</h1>
                    <p className="text-sm text-gray-500 mt-1">Administre los cursos ofertados</p>
                </div>
                {esDirector && (
                    <Button onClick={() => navigate("/cursos/nuevo")} variant="primary">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Nuevo Curso
                    </Button>
                )}
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeader>Nombre</TableHeader>
                        <TableHeader>Precio</TableHeader>
                        <TableHeader>Inicio</TableHeader>
                        <TableHeader>Fin</TableHeader>
                        {esDirector && <TableHeader className="text-right">Acciones</TableHeader>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {cursos.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={esDirector ? 5 : 4} className="text-center text-gray-500 py-8">
                                No hay cursos registrados.
                            </TableCell>
                        </TableRow>
                    ) : (
                        cursos.map((curso) => (
                            <TableRow key={curso.id}>
                                <TableCell className="font-medium text-gray-900">{curso.nombre}</TableCell>
                                <TableCell className="font-semibold text-gray-800">${curso.precio}</TableCell>
                                <TableCell className="text-gray-600">{curso.fecha_inicio}</TableCell>
                                <TableCell className="text-gray-600">{curso.fecha_fin}</TableCell>
                                {esDirector && (
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => navigate(`/cursos/${curso.id}/editar`)}>
                                                Editar
                                            </Button>
                                            <Button variant="ghostDanger" size="sm" onClick={() => confirmDelete(curso)}>
                                                Eliminar
                                            </Button>
                                        </div>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>

            <ConfirmModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                title="Eliminar Curso"
                message={`¿Está seguro de que desea eliminar el curso "${cursoToDelete?.nombre}"? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                isDestructive={true}
                isLoading={deleting}
            />
        </div>
    );
}