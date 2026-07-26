import mongoose from 'mongoose';
import Admin from './Admin';
import Student from './Student';

// Unified helper export for legacy compatibility if needed
export { Admin, Student };
export default mongoose.models.User || mongoose.models.Student || mongoose.models.Admin;
