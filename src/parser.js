const envContent = "PORT=8080\nDB_HOST=127.0.0.1\nSECRET_KEY=ashley123";
const parsed = {};
envContent.split('\n').forEach(line => {
  const [k, v] = line.split('=');
  parsed[k] = v;
});
console.log("Parsed environment variable properties:", parsed);
