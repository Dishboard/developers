import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
import gql from 'vite-plugin-simple-gql';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), gql(), tsconfigPaths()],
});
