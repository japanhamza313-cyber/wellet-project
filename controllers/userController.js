// controllers/userController.js
const { readData, writeData } = require("../data/store");

const createUser = (req, res) => {
    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        const { name } = JSON.parse(body);
        const data = readData();
        const newUser = {
            id: Date.now(),
            name: name,
        };
        data.users.push(newUser);
        writeData(data);

        res.writeHead(201, { "content-type": "application/json" });
        res.end(JSON.stringify(newUser));
    });
};

const getUsers = (req, res) => {
    const data = readData();
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(data.users));
};

const updateUser = (req, res, id) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        const { name } = JSON.parse(body);
        const data = readData();

        const updatedUser = data.users.find((user) => user.id === id);
        if (!updatedUser) {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "User not found" }));
            return;
        }

        updatedUser.name = name;
        writeData(data);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(updatedUser));
    });
};

const deleteUser = (req, res, id) => {
    const data = readData();
    const index = data.users.findIndex((u) => u.id === id);

    if (index !== -1) {
        data.users.splice(index, 1);
        writeData(data);
        res.writeHead(200);
        res.end("User deleted");
    } else {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "User not found" }));
    }
};

module.exports = { createUser, getUsers, updateUser, deleteUser };
