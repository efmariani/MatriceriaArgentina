import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                empresa: resolve(__dirname, 'empresa.html'),
                servicios: resolve(__dirname, 'servicios.html'),
                tecnologia: resolve(__dirname, 'tecnologia.html'),
                maquinas: resolve(__dirname, 'maquinas.html'),
                trabajos: resolve(__dirname, 'trabajos.html'),
                contacto: resolve(__dirname, 'contacto.html'),
            },
        },
    },
});
