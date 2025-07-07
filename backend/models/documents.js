import mongoose from "mongoose"

const documentSchema = mongoose.Schema({
    talentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Talent',
        required: true,
    },
    type: {
        type: String,
        enum: ['ID', 'Diploma', 'Certificate'],
        default: 'ID',
    },
    fileUrl: String,
    status: {
        type: String,
        enum: ['Pending', 'Verified', 'Rejected'],
        default: 'Pending',
    },
    verifiedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    paymentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Payment',
    },
},{
    timestamps:true,
    toJSON: { virtuals: true },  
    toObject: { virtuals: true }
})

const document = mongoose.model("Document",documentSchema)

export default document