const { bcryptHash } = require('../../utils/bcrypt-sign');
const db = require('../../utils/db-control');
const { jwtSign } = require('../../utils/jwt-sign');


async function signup_user(req, res, next) {
    let connection;
    try {
        const name = req.body.name;
        const email = req.body.email;
        const pwd = req.body.pwd;
        const hashed_pwd = await bcryptHash(pwd);

        connection = await db.executeConnection();
        const user_query = `INSERT INTO user_details (u_name, u_email, role_id) VALUES (?)`;
        const user_pwd_query = "INSERT INTO user_cred (u_id, u_password) VALUES (?,?)";
        const user_createdby_query = "UPDATE user_details SET created_by = ? WHERE u_id = ?"

        await db.beginTrans(connection);

        const queryResult = await db.executeQuery(user_query, [[name, email, 2]], connection);
        const user_id = queryResult.insertId;
        await db.executeQuery(user_pwd_query, [user_id, hashed_pwd], connection);
        await db.executeQuery(user_createdby_query, [user_id, user_id], connection);

        await db.commitTrans(connection);

        const token = await jwtSign(user_id);

        console.log("User registered successfully!");
        return ({
            success: true,
            message: "User registered successfully!",
            JWT_Value: token
        });

    } catch (err) {
        if (connection) await db.rollbackTrans(connection);
        throw new Error(err);
    } finally {
        if (connection && connection.release) db.releaseTrans(connection);
    }
}

module.exports = signup_user;