import { resolve } from "path"
import {defineConfig} from "vite"

export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				about: resolve(__dirname, 'pages/about.html'),
				"my-new-journey-as-a-bootcamp-student": resolve(__dirname, 'pages/my-new-journey-as-a-bootcamp-student.html')
			}
		}
	}
})