const express = require('express');
const router = express.Router();
const multer = require('multer');
const excelParser = require('../utils/excelParser');
const pricingEngine = require('../services/pricingEngine');
const transferEngine = require('../services/transferPricingEngine');
const openaiProxy = require('../services/openaiProxy');

const upload = multer();

router.post('/upload-excel', upload.single('file'), async (req, res) => {
  try {
    const data = excelParser.parseBuffer(req.file.buffer);
    res.json({ok:true, data});
  } catch (e) {
    console.error(e);
    res.status(500).json({ok:false, error: e.message});
  }
});

router.post('/pricing/calculate', (req, res) => {
  try {
    const {method, inputs} = req.body;
    const out = pricingEngine.calculate(method, inputs);
    res.json({ok:true, out});
  } catch (e) {
    res.status(500).json({ok:false, error: e.message});
  }
});

router.post('/transfer/analyze', (req, res) => {
  try {
    const {data, params} = req.body;
    const out = transferEngine.analyze(data, params);
    res.json({ok:true, out});
  } catch (e) {
    res.status(500).json({ok:false, error: e.message});
  }
});

router.post('/chat', async (req, res) => {
  try {
    const {messages} = req.body;
    const reply = await openaiProxy.chat(messages);
    res.json({ok:true, reply});
  } catch(e) {
    console.error(e);
    res.status(500).json({ok:false, error: e.message});
  }
});

module.exports = router;
