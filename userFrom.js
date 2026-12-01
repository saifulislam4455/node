function userfrom(req,res){
res.write(`
    <form action="/submit" method="POST">
    <input type="text" name="name" placeholder="Enter your name" required>

    <input type="email" name="email" placeholder="Enter your email" required>

    <input type="password" name="password" placeholder="Enter your password" required>

    <input type="number" name="age" placeholder="Enter your age" required>

    <select name="gender" required>
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
    </select>

    <button type="submit">Submit</button>
</form>`)
}
module.exports=userfrom