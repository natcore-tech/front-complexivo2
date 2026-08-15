import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert,
  FormControlLabel, Switch
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type Puerta, listPuertasAdminApi, createPuertaApi, updatePuertaApi, deletePuertaApi } from "../api/puertas.api";

export default function AdminVehiculosPage() {
  const [items, setItems] = useState<Puerta[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [code, setCode] = useState("");
  const [terminal, setTerminal] = useState("");
  const [is_available, setIsAvailable] = useState(true);
  const [created_at, setCreatedAt] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listPuertasAdminApi();
      setItems(data.results); // DRF paginado
    } catch {
      setError("No se pudo cargar puertas. ¿Login? ¿Token admin?");
    }
  };


  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!code.trim()) return setError("Code y terminal son requeridos");

      const payload = {
        code: code.trim(),
        terminal: terminal.trim(),
        is_available: is_available,
        created_at: created_at.trim(),
      };

      if (editId) await updatePuertaApi(editId, payload);
      else await createPuertaApi(payload as any);

      setEditId(null);
      setCode("");
      setTerminal("");
      setIsAvailable(true);
      setCreatedAt("");
      await load();
    } catch {
      setError("No se pudo guardar puerta. ¿Token admin?");
    }
  };

  const startEdit = (v: Puerta) => {
    setEditId(v.id);
    setCode(v.code);
    setTerminal(v.terminal);
    setIsAvailable(v.is_available);
    setCreatedAt(v.created_at);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deletePuertaApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar puerta. ¿Token admin?");
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Puertas (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>



            <TextField label="Code" value={code} onChange={(e) => setCode(e.target.value)} fullWidth />
            <TextField label="Terminal" value={terminal} onChange={(e) => setTerminal(e.target.value)} fullWidth />
            
          </Stack>

          <Stack direction="row" spacing={3}>

            <FormControlLabel
                control={
                <Switch checked={is_available} onChange={(e) => setIsAvailable(e.target.checked)} />
                }
                label={is_available ? true : false}
            />
         </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>

            
            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={() => { setEditId(null); setCode(""); setTerminal(""); setIsAvailable(true); setCreatedAt(""); }}>Limpiar</Button>
            <Button variant="outlined" onClick={() => { load(); }}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Code</TableCell>
              <TableCell>Terminal</TableCell>
              <TableCell>Is Available</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>{v.id}</TableCell>
                <TableCell>{v.code}</TableCell>
                <TableCell>{v.terminal}</TableCell>
                <TableCell>{v.is_available}</TableCell>
                <TableCell>{v.created_at}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(v)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(v.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}