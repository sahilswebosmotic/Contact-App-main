import {
    Button,
    Box,
    Paper,
    Avatar,
    Stack,
    Table,
    TableContainer,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Typography,
} from "@mui/material";
const TableContact = ({ userData, onDeleteContact, onEditContact }) => {

    return (
        <Box sx={{ px: { xs: 1.5, sm: 2, md: 4 }, pb: { xs: 4, sm: 6 } }}>
            <TableContainer component={Paper} sx={{ borderRadius: 1.5, border: 1, borderColor: "divider", overflowX: "auto" }}>
                <Table sx={{ minWidth: 680 }}>
                    <TableHead sx={{ bgcolor: "grey.100" }}>
                        <TableRow>
                            <TableCell>Profile Image</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Phone Number</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {userData.map((contact) => (
                            <TableRow key={contact.Contact_id}>
                                <TableCell>
                                    {contact.profilImage ? (
                                        <Avatar
                                            src={contact.profilImage}
                                        />
                                    ) : (
                                        "—"
                                    )}
                                </TableCell>
                                <TableCell sx={{ wordBreak: "break-word" }}>{contact.name ? contact.name : "—"}</TableCell>
                                <TableCell sx={{ wordBreak: "break-word", maxWidth: 240 }}>{contact.email ? contact.email : "—"}</TableCell>
                                <TableCell sx={{ wordBreak: "break-word" }}>{contact.phonenumber ? contact.phonenumber : "—"}</TableCell>
                                <TableCell>
                                    <Stack direction={{ lg:"row" ,xs: "column", sm: "column" }} spacing={1}>
                                        <Button
                                            color="error"
                                            variant="contained"
                                            onClick={() => onDeleteContact(contact.Contact_id)}
                                            fullWidth
                                            size="small"
                                        >
                                            Delete
                                        </Button>
                                        <Button
                                            color="success"
                                            onClick={() => onEditContact(contact)}
                                            variant="contained"
                                            fullWidth
                                            size="small"
                                        >
                                            Update
                                        </Button>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ))}

                        {userData.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5}>
                                    <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: "center" }}>
                                        No contacts found. Add a contact to see it here.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
}

export default TableContact