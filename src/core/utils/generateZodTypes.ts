import { generateZodSchemas } from 'zod-prisma-types';

generateZodSchemas({
  prismaClientPath: '@prisma/client', // usually same
  outputPath: './zod',                // your target directory
  createDtoSchemas: true,             // create flat DTOs
  createInputSchemas: true,           // create input types
  createPartialInputSchemas: true,    // for patch/update
  useNamespace: false,                // set to true if you want all schemas grouped
});