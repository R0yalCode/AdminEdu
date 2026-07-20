import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../api/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Modal, ConfirmModal } from "../components/ui/Modal";
import { Alert } from "../components/ui/Alert";
import { Badge } from "../components/ui/Badge";

export default function Academias() {
    const { hasGroup } = useAuth();
    const esDirector = hasGroup(["Director"]);

    const [academias, setAcademias] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Modal Form State
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({ id: null, nombre: "" });
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    // Delete Modal State
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [academiaToDelete, setAcademiaToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        cargarAcademias();
    }, []);

    const cargarAcademias = async () => {
        try {
            setLoading(true);
            setError("");
            const response = await api.get("/academias/");
            setAcademias(response.data);
        } catch (err) {
            console.error("Error al cargar academias:", err);
            setError("No se pudieron cargar las academias. Intente nuevamente.");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenForm = (academia = null) => {
        setFormError("");
        if (academia) {
            setFormData({ id: academia.id, nombre: academia.nombre });
        } else {
            setFormData({ id: null, nombre: "" });
        }
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setFormData({ id: null, nombre: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!formData.nombre.trim()) {
            setFormError("El nombre de la academia es requerido.");
            return;
        }

        try {
            setSubmitting(true);
            if (formData.id) {
                // Actualizar
                const res = await api.put(`/academias/${formData.id}/`, { nombre: formData.nombre.trim() });
                setAcademias(academias.map(a => a.id === formData.id ? res.data : a));
            } else {
                // Crear
                const res = await api.post("/academias/", { nombre: formData.nombre.trim() });
                setAcademias([...academias, res.data]);
            }
            handleCloseForm();
        } catch (err) {
            console.error("Error al guardar academia:", err);
            setFormError(err.response?.data?.nombre?.[0] || err.response?.data?.detail || "Error al guardar la academia.");
        } finally {
            setSubmitting(false);
        }
    };

    const confirmDelete = (academia) => {
        setAcademiaToDelete(academia);
        setIsDeleteOpen(true);
    };

    const handleDelete = async () => {
        if (!academiaToDelete) return;
        
        try {
            setDeleting(true);
            await api.delete(`/academias/${academiaToDelete.id}/`);
            setAcademias(academias.filter(a => a.id !== academiaToDelete.id));
            setIsDeleteOpen(false);
            setAcademiaToDelete(null);
        } catch (err) {
            console.error("Error al eliminar academia:", err);
            setError("No se pudo eliminar la academia. Es posible que tenga cursos asociados.");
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
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Academias</h1>
                    <p className="text-sm text-gray-500 mt-1">Gestión de sedes e instituciones académicas</p>
                </div>
                {esDirector && (
                    <Button onClick={() => handleOpenForm()} variant="primary">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Nueva Academia
                    </Button>
                )}
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeader>ID</TableHeader>
                        <TableHeader>Nombre de la Academia</TableHeader>
                        <TableHeader>Estado</TableHeader>
                        {esDirector && <TableHeader className="text-right">Acciones</TableHeader>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {academias.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={esDirector ? 4 : 3} className="text-center text-gray-500 py-8">
                                No hay academias registradas.
                            </TableCell>
                        </TableRow>
                    ) : (
                        academias.map((academia) => (
                            <TableRow key={academia.id}>
                                <TableCell className="font-medium text-gray-900">#{academia.id}</TableCell>
                                <TableCell className="font-semibold text-gray-800">{academia.nombre}</TableCell>
                                <TableCell>
                                    <Badge variant="green">Activa</Badge>
                                </TableCell>
                                {esDirector && (
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => handleOpenForm(academia)}>
                                                Editar
                                            </Button>
                                            <Button variant="ghostDanger" size="sm" onClick={() => confirmDelete(academia)}>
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

            {/* Modal de Formulario (Crear/Editar) */}
            <Modal
                isOpen={isFormOpen}
                onClose={handleCloseForm}
                title={formData.id ? "Editar Academia" : "Nueva Academia"}
            >
                <form id="academia-form" onSubmit={handleSubmit} className="space-y-4">
                    {formError && <Alert variant="error">{formError}</Alert>}
                    
                    <Input
                        label="Nombre de la Institución"
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        placeholder="Ej. Sede Central Norte"
                        required
                        autoFocus
                    />
                </form>
                <div className="mt-6 flex justify-end gap-3 border-t pt-4">
                    <Button type="button" variant="secondary" onClick={handleCloseForm} disabled={submitting}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="academia-form" variant="primary" isLoading={submitting}>
                        {formData.id ? "Guardar Cambios" : "Crear Academia"}
                    </Button>
                </div>
            </Modal>

            {/* Modal de Confirmación de Eliminación */}
            <ConfirmModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                title="Eliminar Academia"
                message={`¿Está seguro de que desea eliminar la academia "${academiaToDelete?.nombre}"? Esta acción no se puede deshacer y fallará si la academia tiene cursos asociados.`}
                confirmText="Eliminar"
                isDestructive={true}
                isLoading={deleting}
            />
        </div>
    );
}
