const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema(
  
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },

    title: { 
      type: String, 
      required: true, 
      trim: true, 
      minlength: 3, 
      maxlength: 100 
    },

    category: { 
      type: String, 
      enum: ['HVAC', 'Plumbing', 'Electrical', 'Security'], 
      required: true 
    },

    building: { 
      type: String, 
      required: true, 
      trim: true, 
      maxlength: 100
    },

    room: { 
      type: String, 
      required: true, 
      trim: true, 
      maxlength: 100 
    },

    description: { 
      type: String, 
      required: true, 
      trim: true, 
      minlength: 10, 
      maxlength: 2000 
    },

    priority: { 
      type: String, 
      enum: ['Low', 'Medium', 'High'], 
      required: true 
    },

    status: { 
      type: String, 
      enum: ['Open', 'In Progress', 'Resolved'], 
      default: 'Open' 
    },

    reportedDate: { 
      type: Date, 
      default: Date.now 
    }
  }, 

  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('MaintenanceRequest', requestSchema);
