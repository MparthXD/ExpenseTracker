import { Client, Account,Databases } from 'appwrite'

const client = new Client()

client
  .setEndpoint('https://nyc.cloud.appwrite.io/v1')
  .setProject('6979b337000e0888e1ae')

export const account = new Account(client)
export const databases = new Databases(client);

// HARD PROBE
fetch('https://nyc.cloud.appwrite.io/v1/health')
  .then(r => console.log('NETWORK OK', r.status))
  .catch(e => console.log('NETWORK FAIL', e))
