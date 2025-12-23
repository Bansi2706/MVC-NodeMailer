let nodemailer = require("nodemailer");

const mailer = () =>{
    let transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"bansivataliya236@gmail.com",
            pass:"yrueuufyfzhajthv"
        },
    })

    return transporter;
}

module.exports = {mailer};