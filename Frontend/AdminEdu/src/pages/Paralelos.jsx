import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import api from "../api/api";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/Table";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Select } from "../components/ui/Select";
import { Modal, ConfirmModal } from "../components/ui/Modal";
import { Alert } from "../components/ui/Alert";
import { Badge } from "../components/ui/Badge";

export default function Paralelos() {
    const { hasGroup } = useAuth();
    const esAdmin = hasGroup(["Director", "Secretaria"]); // Permisos basados en init_groups.py y ParaleloViewSet

    const [paralelos, setParalelos] = useState([]);
    const [cursos, setCursos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        curso: "",
        docente: "",
        nombre: "",
        dias_clase: "",
        hora_inicio: "",
        hora_fin: "",
        cupo_max: ""
    });
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState("");

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [paraleloToDelete, setParaleloToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            setError("");
            
            // Cargar paralelos y cursos en paralelo
            const [resParalelos, resCursos] = await Promise.all([
                api.get("/paralelos/"),
                api.get("/cursos/")
            ]);
            
            setParalelos(resParalelos.data);
            setCursos(resCursos.data);
        } catch (err) {
            console.error("Error al cargar datos:", err);
            setError("No se pudieron cargar los paralelos o cursos.");
        } finally {
            setLoading(false);
        }
    };

    const handleOpenForm = (paralelo = null) => {
        setFormError("");
        if (paralelo) {
            setFormData({
                id: paralelo.id,
                curso: paralelo.curso,
                docente: paralelo.docente,
                nombre: paralelo.nombre,
                dias_clase: paralelo.dias_clase,
                hora_inicio: paralelo.hora_inicio,
                hora_fin: paralelo.hora_fin,
                cupo_max: paralelo.cupo_max
            });
        } else {
            setFormData({
                id: null,
                curso: "",
                docente: "",
                nombre: "",
                dias_clase: "",
                hora_inicio: "",
                hora_fin: "",
                cupo_max: ""
            });
        }
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormError("");

        // Validar horarios básicas
        if (formData.hora_inicio >= formData.hora_fin) {
            setFormError("La hora de inicio debe ser anterior a la hora de fin.");
            return;
        }

        try {
            setSubmitting(true);
            const payload = {
                curso: Number(formData.curso),
                docente: Number(formData.docente),
                nombre: formData.nombre.trim(),
                dias_clase: formData.dias_clase.trim(),
                hora_inicio: formData.hora_inicio,
                hora_fin: formData.hora_fin,
                cupo_max: Number(formData.cupo_max)
            };

            if (formData.id) {
                const res = await api.put(`/paralelos/${formData.id}/`, payload);
                setParalelos(paralelos.map(p => p.id === formData.id ? res.data : p));
            } else {
                const res = await api.post("/paralelos/", payload);
                setParalelos([...paralelos, res.data]);
            }
            handleCloseForm();
        } catch (err) {
            console.error("Error al guardar paralelo:", err);
            if (err.response?.data) {
                const data = err.response.data;
                // Si es un error de validación de Django REST Framework, mostrarlo bonito
                if (typeof data === 'object' && !data.detail) {
                    const fieldErrors = Object.keys(data).map(key => `${key}: ${data[key]}`);
                    setFormError(fieldErrors.join(" | "));
                } else {
                    setFormError(data.detail || "Ocurrió un error de validación.");
                }
            } else {
                setFormError("Ocurrió un error inesperado al guardar el paralelo.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const confirmDelete = (paralelo) => {
        setParaleloToDelete(paralelo);
        setIsDeleteOpen(true);
    };

    const handleDelete = async () => {
        if (!paraleloToDelete) return;

        try {
            setDeleting(true);
            await api.delete(`/paralelos/${paraleloToDelete.id}/`);
            setParalelos(paralelos.filter(p => p.id !== paraleloToDelete.id));
            setIsDeleteOpen(false);
            setParaleloToDelete(null);
        } catch (err) {
            console.error("Error al eliminar paralelo:", err);
            setError("No se pudo eliminar el paralelo. Puede que tenga registros asociados.");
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
                    <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Paralelos</h1>
                    <p className="text-sm text-gray-500 mt-1">Gestión de secciones, horarios y cupos</p>
                </div>
                {esAdmin && (
                    <Button onClick={() => handleOpenForm()} variant="primary">
                        <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Nuevo Paralelo
                    </Button>
                )}
            </div>

            {error && <Alert variant="error">{error}</Alert>}

            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeader>Curso ID</TableHeader>
                        <TableHeader>Paralelo</TableHeader>
                        <TableHeader>Docente ID</TableHeader>
                        <TableHeader>Horario</TableHeader>
                        <TableHeader>Cupo</TableHeader>
                        {esAdmin && <TableHeader className="text-right">Acciones</TableHeader>}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {paralelos.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={esAdmin ? 6 : 5} className="text-center text-gray-500 py-8">
                                No hay paralelos registrados.
                            </TableCell>
                        </TableRow>
                    ) : (
                        paralelos.map((paralelo) => (
                            <TableRow key={paralelo.id}>
                                <TableCell className="font-medium text-gray-900">
                                    <Badge variant="blue">C-{paralelo.curso}</Badge>
                                </TableCell>
                                <TableCell className="font-semibold text-gray-800">{paralelo.nombre}</TableCell>
                                <TableCell className="text-gray-600">
                                    <Badge variant="gray">D-{paralelo.docente}</Badge>
                                </TableCell>
                                <TableCell>
                                    <div className="text-sm text-gray-900">{paralelo.dias_clase}</div>
                                    <div className="text-xs text-gray-500">{paralelo.hora_inicio} - {paralelo.hora_fin}</div>
                                </TableCell>
                                <TableCell className="text-gray-600 font-medium">{paralelo.cupo_max}</TableCell>
                                {esAdmin && (
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => handleOpenForm(paralelo)}>
                                                Editar
                                            </Button>
                                            <Button variant="ghostDanger" size="sm" onClick={() => confirmDelete(paralelo)}>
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

            <Modal
                isOpen={isFormOpen}
                onClose={handleCloseForm}
                title={formData.id ? "Editar Paralelo" : "Nuevo Paralelo"}
                maxWidth="lg"
            >
                <form id="paralelo-form" onSubmit={handleSubmit} className="space-y-4">
                    {formError && <Alert variant="error">{formError}</Alert>}
                    
                    <Select
                        label="Curso Asociado"
                        name="curso"
                        value={formData.curso}
                        onChange={handleChange}
                        required
                        options={cursos.map(c => ({ value: c.id, label: `${c.nombre} ($${c.precio})` }))}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Nombre del Paralelo"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            required
                            placeholder="Ej. A, B, Nocturno..."
                        />
                        <Input
                            label="ID del Docente"
                            name="docente"
                            type="number"
                            min="1"
                            value={formData.docente}
                            onChange={handleChange}
                            required
                            placeholder="Ej. 1"
                        />
                        <p className="col-span-1 sm:col-span-2 text-xs text-gray-500 -mt-2 mb-2">
                            * Ingrese el ID numérico del Docente. Puede consultar los IDs en el panel de administración.
                        </p>
                    </div>

                    <Input
                        label="Días de Clase"
                        name="dias_clase"
                        value={formData.dias_clase}
                        onChange={handleChange}
                        required
                        placeholder="Ej. Lunes y Miércoles"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Input
                            label="Hora de Inicio"
                            name="hora_inicio"
                            type="time"
                            value={formData.hora_inicio}
                            onChange={handleChange}
                            required
                        />
                        <Input
                            label="Hora de Fin"
                            name="hora_fin"
                            type="time"
                            value={formData.hora_fin}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <Input
                        label="Cupo Máximo"
                        name="cupo_max"
                        type="number"
                        min="1"
                        value={formData.cupo_max}
                        onChange={handleChange}
                        required
                    />
                </form>
                <div className="mt-6 flex justify-end gap-3 border-t pt-4">
                    <Button type="button" variant="secondary" onClick={handleCloseForm} disabled={submitting}>
                        Cancelar
                    </Button>
                    <Button type="submit" form="paralelo-form" variant="primary" isLoading={submitting}>
                        {formData.id ? "Guardar Cambios" : "Crear Paralelo"}
                    </Button>
                </div>
            </Modal>

            <ConfirmModal
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onConfirm={handleDelete}
                title="Eliminar Paralelo"
                message={`¿Está seguro de que desea eliminar el paralelo "${paraleloToDelete?.nombre}"? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                isDestructive={true}
                isLoading={deleting}
            />
        </div>
    );
}
