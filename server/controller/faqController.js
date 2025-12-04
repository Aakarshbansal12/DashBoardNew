const db= require('../models')

module.exports={
    addFaq: async(req,res)=>{
        try {
            const{question,answer}=req.body;
            const data=await db.faq.create({
                question:question,
                answer:answer
            })
            return res.status(200).json(data);
            
        } catch (error) {
            console.log(error,"error in adding faq")
        }
    },
    getAllfaq: async(req,res)=>{
        try {
            const data=await db.faq.findAll();
            return res.status(200).json(data)
            
        } catch (error) {
            console.log(error,"error in getting all faq")
        }
    },
    getFaq: async(req,res)=>{
        try {
            const {id}=req.params;
            const data=await db.faq.findOne({
                where:{id:id}
            })
            return res.status(200).json(data)
            
        } catch (error) {
            console.log(error,'error in get faq')
        }
    },
    updateFaq: async(req,res)=>{
        try {
            const{question,answer}=req.body;
            const {id}=req.params;
            const data=await db.faq.update({
                question:question,
                answer:answer
            },{
                where:{id:id}
            })
            return res.status(200).json({message: 'FAQ Updated Successfully'})
            
        } catch (error) {
            console.log(error,'error in updating FAQ')
        }
    },
    deleteFaq:async(req,res)=>{
        try {
            const{id}=req.params;
            await db.faq.destroy({
                where:{id:id}
            })
            return res.json({message:'FAQ deleted successfully'})
            
        } catch (error) {
            console.log(error,'error in deleting the FAQ')
        }
    }
}