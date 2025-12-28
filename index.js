const express = require('express');
const users = require('./MOCK_DATA.json')
const fs = require('fs');
const app =express();
const port = 8000;
//middleware-plugin
app.use(express.urlencoded({extended:true}));
app.use(express.json());
//routes
app.get('/users',(req,res)=>{
    const html = `<ul>
    ${users.map((user)=>`<li>${user.first_name}</li>`).join("")}
    </ul>`;
    return res.send(html);
});

app.get('/api/users',(req,res)=>{
    return res.json(users);
});

// app.get('/api/users/:id',(req,res)=>{
//     const id = Number(req.params.id);
//     const user = users.find((user)=>user.id === id);
//     return res.json(user);
// });

//grouping
app.post('/api/users',(req,res)=>{
    // create a user
    const body = req.body;
    users.push({id: users.length +1, ...body});
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
        return res.send({status:'success',id: users.length});
    });
    
});
app
.route('/api/users/:id')
.get((req,res)=>{
    const id = Number(req.params.id);
    const user = users.find((user)=>user.id === id);
    return res.json(user);})

.patch((req,res)=>{
    // edit a user (partial update)
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ status: 'error', message: 'invalid id' });
    const idx = users.findIndex((user) => user.id === id);
    if (idx === -1) return res.status(404).json({ status: 'error', message: 'user not found' });
    if (!req.body || Object.keys(req.body).length === 0) return res.status(400).json({ status: 'error', message: 'empty body' });

    // Prevent changing the id
    const updatedUser = { ...users[idx], ...req.body, id: users[idx].id };
    users[idx] = updatedUser;

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            console.error('Failed to write users file', err);
            return res.status(500).json({ status: 'error', message: 'could not save user' });
        }
        return res.json({ status: 'success', user: updatedUser });
    });

})
.delete((req,res)=>{
    // delete a user
    const id = Number(req.params.id);
    if (Number.isNaN(id)) return res.status(400).json({ status: 'error', message: 'invalid id' });
    const idx = users.findIndex((user) => user.id === id);
    if (idx === -1) return res.status(404).json({ status: 'error', message: 'user not found' });

    const deletedUser = users.splice(idx, 1)[0];

    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users, null, 2), (err) => {
        if (err) {
            console.error('Failed to write users file', err);
            return res.status(500).json({ status: 'error', message: 'could not save changes' });
        }
        return res.json({ status: 'success', deleted: deletedUser });
    });
});

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
});