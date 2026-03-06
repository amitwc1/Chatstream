const express = require('express');
const router = express.Router();

const reports = [];

router.post('/', (req, res) => {
  const { reporterId, reportedId, reason } = req.body;

  if (!reporterId || !reportedId || !reason) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const allowedReasons = ['inappropriate', 'spam', 'harassment', 'other'];
  if (!allowedReasons.includes(reason)) {
    return res.status(400).json({ error: 'Invalid reason' });
  }

  const report = {
    id: reports.length + 1,
    reporterId,
    reportedId,
    reason,
    timestamp: new Date().toISOString(),
  };

  reports.push(report);
  console.log('Report filed:', report);
  res.status(201).json({ message: 'Report submitted' });
});

module.exports = { reportRoutes: router };
