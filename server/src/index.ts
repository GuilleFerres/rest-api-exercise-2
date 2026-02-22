import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHandler } from 'graphql-http/lib/use/express';
import { schema } from './graphql/schema.js';
import { resolvers } from './graphql/resolver.js';

const PORT = 3000;
const app = express();
app.use(express.json());

const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use('/', express.static(path.resolve(__dirname, '../public')));


app.use('/graphql', createHandler({ schema, rootValue: resolvers }));
app.use('/playground', async (req, res) => {
  res.sendFile(path.resolve(__dirname, 'graphql/playground.html'));
});

app.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`);
  console.log(
    `GraphQL Playground running at http://localhost:${PORT}/playground`
  );
  console.log(`GraphQL Server ready at por http://localhost:${PORT}/graphql`);
});
