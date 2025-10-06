const blogSchema = require("../Schemas/blogSchema");

//creating a blog.
const createBlog = ({title, textBody, userId}) => {
    return new Promise(async(resolve, reject) => {

        const blogObj = new blogSchema({
            title: title,
            textBody: textBody,
            userId: userId,
            creationTimeDate: Date.now(),
        });
        try {
            const blogDb = await blogObj.save();
            resolve(blogDb);
        } catch (error) {
            reject(error);
        }
    });
}

//read/get all blogs
const getAllBlogs = ({SKIP}) => {
    return new Promise(async(resolve, reject) => {
        //skip,limit,sort  of data
        console.log(SKIP, typeof SKIP);
        try {
            const blogDb = await blogSchema.aggregate(
                [          //1.sort the data 1st
                    {
                        $sort: {creationTimeDate: -1} //(+1 ascending order of time & -1 is descending order of time).
                    },
                    {
                        $skip: SKIP
                    },
                    {
                        $limit: 5 //It gives 1st 5 blogs to user and then next 5 and so on..
                    }
                ],
            );
            //console.log(blogDb);
            resolve(blogDb);
        } catch (error) {
            //console.log(error);
            reject(error);
        }
    })
}

// read/get my blogs only.
const getMyBlogs = ({userId, SKIP}) => {
    return new Promise(async(resolve, reject) => {
        //1.match, 2.sort, 3.pagination
        try {
            const myBlogsDb = await blogSchema.aggregate([
                {
                    $match: {userId: userId}
                },
                {
                    $skip: SKIP
                },
                {
                    $limit: 5 
                }
            ]);
            console.log("Star",myBlogsDb);
            resolve(myBlogsDb);
        } catch (error) {
            
        }
    })
}

//find the blog which is need to be edited in db with given blogId.
const findBlogWithId = ({blogId}) => {
    return new Promise(async(resolve, reject) => {
        if(!blogId){
            reject("missing blogId");
        }
        try {
            const blogDb = await blogSchema.findOne({_id: blogId});
            if(!blogDb){
                reject(`Blog not found with given blogId: ${blogId}`);
            }
            resolve(blogDb);
        } catch (error) {
            reject(error);
        }
    })
}
module.exports = {createBlog, getAllBlogs, getMyBlogs, findBlogWithId};