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
    location: {
        type: String,
        enum: ['Remote', 'Somalia', 'Kenya'],
        default: 'Remote',
    },
    expectedSalary: {
        type: Number,
        required: false,
    },
    employmentType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Freelance'],
        default: 'Full-time',
    },
    languages: [String],
    educationLevel: {
        type: String,
        enum: ['High School', 'Bachelor', 'Master', 'PhD', 'Other'],
        required: false,
    },
    workPreferences: {
        remoteWork: {
            type: Boolean,
            default: true,
        },
        travelWillingness: {
            type: Boolean,
            default: false,
        },
        relocationWillingness: {
            type: Boolean,
            default: false,
        },
    },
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