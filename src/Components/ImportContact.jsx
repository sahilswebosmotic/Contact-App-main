import { Box, Container, Modal, Typography } from "@mui/material";
import { useCSVReader } from "react-papaparse";

const ImportContact = ({ open, onClose, onImport }) => {
    const { CSVReader } = useCSVReader();

    return (
        <Modal open={open} onClose={onClose}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100vh",
                }}
            >
                <Container sx={{ bgcolor: "background.paper", p: 3 }}>
                    <Typography variant="h6">Import Contacts</Typography>

                    <CSVReader
                        onUploadAccepted={(results) => {
                            const rows = results?.data || [];

                            console.log("CSV DATA:", rows);

                            if (onImport) onImport(rows);

                            onClose();
                        }}
                    >
                        {({ getRootProps, acceptedFile, getRemoveFileProps }) => (
                            <>
                                <button {...getRootProps()}>
                                    Browse CSV
                                </button>

                                <div>{acceptedFile?.name}</div>

                                <button {...getRemoveFileProps()}>
                                    Remove
                                </button>
                            </>
                        )}
                    </CSVReader>
                </Container>
            </Box>
        </Modal>
    );
};

export default ImportContact;

