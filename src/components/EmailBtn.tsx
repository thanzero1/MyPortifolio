import React, { useState } from 'react'
import { Button, Box, Typography, Fade, TextField } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import CloseIcon from '@mui/icons-material/Close'



function EmailBtn() {
    const [secaoVisivel, setSecaoVisivel] = useState(false);

    const toggleSecao = () => {
        setSecaoVisivel(prev => !prev);
    };

    const IconeAtual = secaoVisivel ? <CloseIcon /> : <SendIcon />;

    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleEmailChange = (event) => {
        setEmail(event.target.value);
    };



    return (



        <>
            <Button variant="contained" size="medium" sx={{ backgroundColor: "#FFF", color: '#212121', mt: 3, ml: 1 }} endIcon={IconeAtual} onClick={toggleSecao}>
                {secaoVisivel ? "Cancelar Email" : "Enviar email"}
            </Button>


            {secaoVisivel && (

                <Fade
                    in={secaoVisivel} // Usa o estado para controlar a opacidade
                    timeout={500}      // Opcional: define a duração em milissegundos (0.5s)
                    unmountOnExit      // Remove o elemento do DOM quando oculto


                >
                    <Box sx={{ width: '60vw', height: '300px', boxSizing: 'border-box', mt: 1, backgroundColor: '#ffffff21', display: 'flex', alignItems:'', p: 2,flexDirection:'column', borderRadius: '0px 8px 8px 0px' }}>
                        <Typography variant='h6' sx={{
                            color: '#fff'
                        }}> Preencha os campos </Typography>

                        <TextField
                            label="Seu Email" // O rótulo que flutua
                            type="email" // Importante para validação básica em mobile
                            variant="filled" // Estilo do campo (pode ser 'outlined' ou 'standard')
                            value={email} // Conecta o campo ao estado 'email'
                            onChange={handleEmailChange} // Conecta a digitação à função 'handleEmailChange'
                            sx={{
                                input: { color: 'white' }, // Cor do texto digitado
                                label: { color: 'rgba(255, 255, 255, 0.7)' }, // Cor do rótulo
                                '& .MuiFilledInput-root': {
                                    backgroundColor: 'rgba(0, 0, 0, 0.3)', // Fundo do input
                                    '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.4)' },
                                    '&.Mui-focused': { backgroundColor: 'rgba(0, 0, 0, 0.4)' },
                                },
                            }}
                        />

                        <TextField
                        label="Escreva sua mensagem"
                        type="text"
                        variant="filled"
                        value={message}/>

                    </Box>

                </Fade>
            )}

        </>
    )


};

export default EmailBtn;