import mongoose from "mongoose"

const talentSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    skills: [String],
    experience: Number,
    availability: String,
    screeningStatus: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending',
    },
    isReadyToWork: Boolean,
    documents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
    }],
    portfolioUrl: String,
},{
    timestamps: true,
    toJSON: { virtuals: true },  
    toObject: { virtuals: true }
})

const talent = mongoose.model("Talent", talentSchema)

export default talent