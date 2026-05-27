# 1. WSL Setup (Linux inside Windows)

## What is WSL?

WSL means:

```text id="1readme"
Windows Subsystem for Linux
```

Basically:

- Linux runs inside Windows
- without heavy VM
- lightweight backend environment

Why use?
Because:

- most servers run Linux
- Docker works better
- backend deployment mostly Linux-based

---

# 2. Basic Linux Navigation

## Go to Home Directory

```bash id="2readme"
cd ~
```

Why?
`~` means:

```text id="3readme"
/home/your-username
```

Home folder.

---

## Check Current Folder

```bash id="4readme"
pwd
```

Meaning:

```text id="5readme"
print working directory
```

Shows:

```text id="6readme"
/home/arihant
```

---

## List Files/Folders

```bash id="7readme"
ls
```

Used to see:

- files
- folders

inside current directory.

---

# 3. Create Project Structure

## Create folders

```bash id="8readme"
mkdir -p ~/project/backend
```

Why?
`mkdir` = make directory.

`-p` creates parent folders automatically.

---

## Enter Folder

```bash id="9readme"
cd ~/project/backend
```

---

# 4. Install Node.js

## Install Node setup

```bash id="10readme"
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
```

Why?
Adds Node.js repository.

---

## Install Node

```bash id="11readme"
sudo apt install -y nodejs
```

Why?
Installs:

- node
- npm

---

## Verify Installation

```bash id="12readme"
node -v
npm -v
```

Checks versions.

---

# 5. Create Backend Project

## Create project folder

```bash id="13readme"
mkdir task-tracker
cd task-tracker
```

---

## Initialize Node Project

```bash id="14readme"
npm init -y
```

Creates:

```text id="15readme"
package.json
```

Why important?
Stores:

- dependencies
- scripts
- project metadata

---

# 6. Install Dependencies

```bash id="16readme"
npm install express uuid@8
```

---

## Why Express?

Express is backend framework.

Helps with:

- routes
- APIs
- requests
- responses

---

## Why uuid?

Generates unique IDs.

Example:

```text id="17readme"
a7d8-92jd-...
```

Useful for:

- task IDs
- database IDs

---

# 7. Create Backend Server

## Create file

```bash id="18readme"
nano server.js
```

Why nano?
Terminal text editor.

---

## Important Express Concepts

### Create Express App

```js id="19readme"
const app = express();
```

Backend server object.

---

### Middleware

```js id="20readme"
app.use(express.json());
```

Why?
Converts JSON request body into JS object.

Without this:

```js id="21readme"
req.body;
```

becomes undefined.

---

### Routes

```js id="22readme"
app.get();
app.post();
app.put();
app.delete();
```

Used for:

- GET -> fetch data
- POST -> create data
- PUT -> update data
- DELETE -> remove data

---

### Start Server

```js id="23readme"
app.listen(3000);
```

Runs backend on:

```text id="24readme"
localhost:3000
```

---

# 8. Run Backend Locally

```bash id="25readme"
node server.js
```

Why?
Starts Node.js server.

---

## Stop Server

```text id="26readme"
Ctrl + C
```

Stops running process.

---

# 9. Docker Basics

## What is Docker?

Docker packages:

- app
- dependencies
- runtime

inside isolated container.

Why useful?

```text id="27readme"
"Works on my machine" problem solved
```

---

# 10. Dockerfile

## Create Dockerfile

```bash id="28readme"
nano Dockerfile
```

---

## Dockerfile Content

```dockerfile id="29readme"
FROM node:18-alpine

WORKDIR /app

COPY package.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "server.js"]
```

---

## Meaning of Each Line

### FROM

```dockerfile id="30readme"
FROM node:18-alpine
```

Uses lightweight Node.js Linux image.

---

### WORKDIR

```dockerfile id="31readme"
WORKDIR /app
```

Container working folder.

---

### COPY

```dockerfile id="32readme"
COPY package.json ./
```

Copies package.json into container.

---

### RUN

```dockerfile id="33readme"
RUN npm install
```

Installs dependencies inside container.

---

### EXPOSE

```dockerfile id="34readme"
EXPOSE 3000
```

Documents app port.

---

### CMD

```dockerfile id="35readme"
CMD ["node", "server.js"]
```

Runs backend when container starts.

---

# 11. .dockerignore

## Create file

```bash id="36readme"
echo "node_modules" > .dockerignore
```

Why?
Avoid copying unnecessary node_modules.

Container installs its own dependencies.

---

# 12. Build Docker Image

```bash id="37readme"
docker build -t task-tracker .
```

Meaning:

- build Docker image
- tag name = task-tracker
- `.` means current folder

---

# 13. Run Docker Container

```bash id="38readme"
docker run -d -p 3000:3000 --name task-api task-tracker
```

---

## Meaning

### -d

Detached/background mode.

---

### -p

```text id="39readme"
hostPort:containerPort
```

Maps:

```text id="40readme"
localhost:3000
-> container:3000
```

---

### --name

Container readable name.

---

# 14. Docker Commands

## Running containers

```bash id="41readme"
docker ps
```

---

## All containers

```bash id="42readme"
docker ps -a
```

---

## Container logs

```bash id="43readme"
docker logs task-api
```

Used for debugging.

---

## Stop container

```bash id="44readme"
docker stop task-api
```

---

## Remove container

```bash id="45readme"
docker rm task-api
```

---

# 15. Postman Testing

## Why Postman?

Browser only supports GET easily.

Postman supports:

- POST
- PUT
- DELETE
- JSON body
- headers

Backend testing tool.

---

# 16. PM2 Process Manager

## Why PM2?

Normal:

```bash id="46readme"
node server.js
```

dies when terminal closes.

PM2:

- keeps app alive
- restarts crashes
- manages logs

---

## Install PM2

```bash id="47readme"
sudo npm install -g pm2
```

---

## Start app

```bash id="48readme"
pm2 start server.js --name task-api
```

---

## View running apps

```bash id="49readme"
pm2 list
```

---

## View logs

```bash id="50readme"
pm2 logs task-api
```

---

## Stop app

```bash id="51readme"
pm2 stop task-api
```

---

## Delete app

```bash id="52readme"
pm2 delete task-api
```

---

# 17. Linux Background Process

## Run process in background

```bash id="53readme"
node server.js &
```

`&` means:
run in background.

---

# 18. Find Running Process

```bash id="54readme"
ps aux | grep node
```

Shows running node processes.

---

# 19. Kill Process

```bash id="55readme"
kill PID
```

Stops process.

---

# 20. Check Port Usage

```bash id="56readme"
lsof -i :3000
```

Shows which process uses port 3000.

---

# Main Concepts Learned Today

## Backend

- Express
- CRUD
- APIs
- Routes
- JSON
- HTTP methods

---

## Linux

- navigation
- processes
- permissions
- ports

---

## Docker

- images
- containers
- port mapping
- isolation

---

## Deployment

- background services
- PM2
- logs
- runtime management

---

# Biggest Realizations

## 1.

Backend is NOT just coding.

It includes:

- networking
- processes
- deployment
- debugging

---

## 2.

Docker is NOT virtual machine.

It is:

```text id="57readme"
isolated application container
```

---

## 3.

Logs are critical.

Real debugging starts with:

```text id="58readme"
docker logs
pm2 logs
```

not random guessing.

---

# Final Architecture Learned Today

```text id="59readme"
Postman / Browser
        ↓
localhost:3000
        ↓
Docker Port Mapping
        ↓
Container
        ↓
Express Server
        ↓
Routes
        ↓
Tasks Array
```

This is your first real backend system.
