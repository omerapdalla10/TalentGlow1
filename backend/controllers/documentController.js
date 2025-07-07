import { Document } from '../models/documentModel.js';
import { catchAsync } from '../utils/catchAsync.js';
import { factory } from './handlerFactory.js';
import { AppError } from '../utils/appError.js';

// 1. User uploads document (initiates payment)
export const uploadDocument = catchAsync(async (req, res, next) => {
  const { type, fileUrl } = req.body;
  
  // Basic validation
  if (!['ID', 'Diploma', 'Certificate'].includes(type)) {
    return next(new AppError('Invalid document type', 400));
  }

  const doc = await Document.create({
    talentId: req.user.talentProfile,
    type,
    fileUrl,
    status: 'Pending'
  });

  // Payment initiation would go here (M-Pesa/Stripe)
  // await initiatePayment(req.user.id, 'verification');

  res.status(201).json({
    status: 'success',
    data: { document: doc }
  });
});

// 2. Get user's documents (factory)
export const getMyDocuments = factory.getAll(Document, {
  filter: { talentId: 'req.user.talentProfile' } // Auto-filter by user
});

// 3. Check document status (simplified factory)
export const getDocumentStatus = factory.getOne(Document, {
  allowFor: 'talent' // Only owner can check status
});

// 4. Admin list pending docs (factory with filter)
export const getPendingDocuments = factory.getAll(Document, {
  filter: { status: 'Pending' },
  isAdmin: true
});

// 5. Admin approve/reject (custom logic)
export const reviewDocument = catchAsync(async (req, res, next) => {
  const { status } = req.body;
  const doc = await Document.findByIdAndUpdate(
    req.params.id,
    { 
      status,
      verifiedBy: req.user.id,
      verifiedAt: new Date()
    },
    { new: true, runValidators: true }
  );

  if (!doc) return next(new AppError('Document not found', 404));

  // Optional: Notify talent via email/webhook
  // await notifyTalent(doc.talentId, status);

  res.status(200).json({
    status: 'success',
    data: { document: doc }
  });
});

// Connect to factory where possible
export const getDocument = factory.getOne(Document);
export const deleteDocument = factory.deleteOne(Document);