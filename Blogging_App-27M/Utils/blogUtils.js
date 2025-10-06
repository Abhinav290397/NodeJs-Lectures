const blogDataValidation = ({title, textBody}) => {
    return new Promise((resolve, reject) => {
        if(!title){
            reject("Blog title is missing");
        }
        if(!textBody){
            reject("Blog body is missing")
        }
        if(typeof title !== "string"){
            reject("Title should be a text");
        }
        if(typeof textBody !== "string"){
            reject("Text Body should be a text");
        }
        resolve();
    });
}

module.exports = {blogDataValidation};