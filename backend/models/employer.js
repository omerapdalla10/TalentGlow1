import mongoose from 'mongoose';  

const employerSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true,
    },
    industry: {
        type: String,
        required: [true, 'Please provide your industry'],
        trim: true,
    },
    hiringPreferences: {
        skills: [String],
        budgetRange: {
            min: Number,
            max: Number,
        },
        locationPreference: {
            type: String,
            enum: ['Remote', 'Somalia', 'Kenya'],
            default: 'Remote',
        },
        employmentTypePreference: {
            type: String,
            enum: ['Full-time', 'Part-time', 'Contract', 'Freelance'],
            default: 'Full-time',
        },
        experienceLevelPreference: {
            type: String,
            enum: ['Entry', 'Mid', 'Senior', 'Expert'],
            required: false,
        },
        availabilityPreference: {
            type: String,
            enum: ['Immediate', '1-2 Weeks', '2-4 Weeks', 'More than 4 Weeks'],
            default: '2-4 Weeks',
        },
    },
    jobPosts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobPost',
    }],

}, {  
    timestamps: true,
    toJSON: { virtuals: true },  
    toObject: { virtuals: true }  
}); 


const Employer = mongoose.model('Employer', employerSchema);  
  
export default Employer;