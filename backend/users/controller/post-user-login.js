const {jwtSign} = require('../../utils/jwt-sign');
const db = require('../../utils/db-control');
const { bcryptCompare } = require('../../utils/bcrypt-sign');

async function login_user(req, res) {
    let connection;
    try {
        const email = req.body.email;
        const pwd = req.body.pwd;
        const query = `
                    SELECT
                        u.u_id,
                        uc.u_password
                    FROM user_cred AS uc
                    INNER JOIN user_details AS u
                        ON uc.u_id = u.u_id
                    WHERE u.u_email = ?;
                    `;

        connection = await db.executeConnection();


        const user_pwd_recored = await db.executeQuery(query, [email], connection);


        if (!user_pwd_recored || user_pwd_recored.length === 0) {
            return res.status(401).send("Invaild Password and User");
        }

        const Match = await bcryptCompare(pwd, user_pwd_recored[0].u_password);
        if (!Match) {
            console.log("Invaild EMAIL OR PASSWORD");
            return res.status(401).send("Invaild Password and User");
        }
        
        const token = await jwtSign(user_pwd_recored[0].u_id);
        console.log("Logged in.! Correct Password.! ");
        return ({
            success: true,
            message: "Correct Password !",
            JWT_Value: token
        });
    } catch (err) {
        throw err;
    } finally {
        if (connection) db.releaseTrans(connection);
    }
}

module.exports = login_user;