const User = require("../Models/userModel");

const { createBlog, getAllBlogs, getMyBlogs, findBlogWithId } = require("../Models/blogModel");
const { blogDataValidation } = require("../Utils/blogUtils");

//creating ans storing the blog in db.
const createBlogController = async(req, res) => {
    console.log("Himalayas", req.session);

    const {title, textBody} = req.body;
    const userId = req.session.user.user_id;
    console.log("HIIIIIIII", userId);
    console.log("Title:", title);
    console.log("Text body:", textBody);

    //1st do data validation.
    try{
       await  blogDataValidation({title, textBody});
       await User.findUserWithKey({key: userId});
    }
    catch(err){
        console.log("ERR ayi h", err);
        return res.send({
            status: 400,
            message: "Irrelevent Data",
            err: err
        })
    }
    //saving the blog in db.
    try {
        const blogDb = await createBlog({title, textBody, userId});
        return res.send({
            status:201,
            message: "Blog created Successfully",
            data:blogDb,
        })
    } catch (error) {
        console.log("haaa",error);
        return res.send({
            status:500,
            message: "Internal Server error",
            error: error
        });
    }
}

//read all the blogs from db.
const readBlogsController = async(req, res) => {
    //applying pagination
    const SKIP = Number(req.query.skip) || 0;

    //get all the blogs
    try {
        const blogDb = await getAllBlogs({SKIP}); //blogDb is an array 
        if(blogDb.length === 0){
            return res.send({
                status: 201,
                message: "No Content found",
            })
        }
        return res.send({
            status: 200,
            message: "Blog read success",
            data: blogDb,
        });
    } catch (error) {
        //console.log(error);
        return res.send({
            status: 500,
            message: "Internal Server Error",
            error: error
        });
    }

}

// read my blogs from db.
const readMyBlogsController = async(req, res) => {
    const userId = req.session.user.user_id;
    const SKIP = Number(req.query.skip) || 0;

    try {
        const myBlogsDb = await getMyBlogs({userId, SKIP});
        if(myBlogsDb.length === 0){
            return res.send({
                status: 203,
                message: "No Blogs found",
            });
        }
        return res.send({
            status:200,
            message: "Read Success",
            data:myBlogsDb,
        })
    } catch (error) {
        return res.send({
            status: 500,
            message: "internal server error",
        })
    }
}

// edit my blogs.
const editMyBlogController = async(req, res) => {
    /*what we needed-
      data: {title, textBody}
      blogId - _id(unique for all blogs)
      userId
    */
   console.log(req.body);
   const{title, textBody} = req.body.data;
   const blogId = req.body.blogId;  //This is unique id for each blog and we have to send that while making this request, so that this api can find the blog which we have to edit.
   const userId = req.session.user.user_id;
   console.log("Artemis", blogId, userId);

   try {
    //validating the blog is coming to edit is valid(in sense of format) or not.
    await blogDataValidation({title, textBody});
    
   } catch (error) {
    console.log("Concord", error);
    return res.send({
        status:400,
        message: "invalid data",
        error: error,
    });
   }

   //Now find the blog in db with given blogId.
   try {
    const blogDb = await findBlogWithId({blogId});

    //compare the ownership of blog
    console.log("Saturn",blogDb, blogDb.userId, userId);
    //id1.equals(id2)
    if(!blogDb.userId.equals(userId)){
        return res.send({
            status: 403,
            message: "Not allowed to edit the blog",
        });
    }
    //we can edit the blog only within 30 mins of creation.So check for 30mins
    console.log(blogDb.creationTimeDate, Date.now()); //as obivious, Date.Now()(current date) > creationTimeDate(Time at which blog is created)
    console.log((Date.now() - blogDb.creationTimeDate)/(1000*60)); //mins.
    const diff = ((Date.now() - blogDb.creationTimeDate)/(1000*60));
    if(diff > 30){
        return res.send({
            status: 400,
            message: "Not allowed to edit the blog after 30 minutes",
        });
    }

    //edit the blog in db.
    

    return res.send("Working fine");
   } catch (error) {
    console.log(error);
    return res.send({
        status: 400,
        message: "Blog not found",
        error: error
    });
    
   }
}

module.exports = {createBlogController, readBlogsController, readMyBlogsController, editMyBlogController};