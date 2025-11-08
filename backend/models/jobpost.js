import mongoose from 'mongoose';  


const jobPostSchema = mongoose.Schema({
    employerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employer',
        required: true,
    },
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
        trim: true,
    },
    requiredSkills: [String],
    experience: Number,
    budget: Number,
    location: {
        type: String,
        enum: ['Remote', 'Somalia', 'Kenya'],
        default: 'Remote',
    },
    employmentType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Freelance'],
        default: 'Full-time',
    },
    status: {
        type: String,
        enum: ['Open', 'Closed', 'Filled'],
        default: 'Open',
    },
    matchedTalents: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Talent',
    }],
    filledAt: Date
},{
    timestamps: true,
    toJSON: { virtuals: true },  
    toObject: { virtuals: true }
})

const JobPost = mongoose.model('JobPost', jobPostSchema);  

export default JobPost;