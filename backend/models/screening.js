import mongoose from "mongoose"

const screeningSchema = mongoose.Schema({
    talentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Talent',
        required: true,
    },
    testResults: [{
        testLink: String,
        score: Number,
    }],
    interviewSlot: Date,
    interviewerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
    status: {
        type: String,
        enum: ['Scheduled', 'Completed', 'Cancelled'],
        default: 'Scheduled',
    }
},{timestamps:true})

const Screening = mongoose.model("Screening",screeningSchema)

export default Screening