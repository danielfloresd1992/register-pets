import express from 'express';
import fs from 'fs';
import { pathToFileURL } from 'url'
import { join } from 'path';
import {  globSync } from 'glob';

const { Router } = express;

const router = Router();



const routerFiles = globSync('src/resources//**/*.routes.ts',{})


for(const file of routerFiles){
    const pathRouter = join(process.cwd(), file);
    const fileUrl = pathToFileURL(pathRouter).href;
    const {default: resourceRouter } = await import(fileUrl);
    router.use(resourceRouter.path, router)
}

console.log('Routes loaded');



export default router;
