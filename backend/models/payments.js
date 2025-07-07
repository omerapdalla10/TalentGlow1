import mongoose from "mongoose"

const paymentSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    amount: Number,
    currency: {
        type: String,
        enum: ['USD', 'KES', 'SOS'],
        default: 'USD',
    },
    gateway: {
        type: String,
        enum: ['Stripe', 'M-Pesa', 'Zaad'],
        default: 'Stripe',
    },
    status: {
        type: String,
        enum: ['Success', 'Failed', 'Pending'],
        default: 'Pending',
    },
    purpose: {
        type: String,
        enum: ['Verification', 'Screening', 'Subscription'],
        default: 'Verification',
    },
    referenceId: String,

},{
    timestamps:true,
    toJSON: { virtuals: true },  
    toObject: { virtuals: true }
})

const payment = mongoose.model("Payment",paymentSchema)

export default payment