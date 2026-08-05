import Journal from '../models/Journal.js';

/**
 * @desc    Get user journal entries (with optional search query & tag filter)
 * @route   GET /api/journals
 * @access  Private
 */
export const getJournals = async (req, res, next) => {
  try {
    const { q, tag } = req.query;
    const query = { user: req.user._id };

    if (q) {
      query.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } }
      ];
    }

    if (tag && tag !== 'All') {
      query.tags = tag;
    }

    const journals = await Journal.find(query).sort({ date: -1 });

    res.json({
      success: true,
      count: journals.length,
      data: journals
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new journal entry
 * @route   POST /api/journals
 * @access  Private
 */
export const createJournal = async (req, res, next) => {
  try {
    const { title, content, tags, mood, date } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both title and journal content'
      });
    }

    const journal = await Journal.create({
      user: req.user._id,
      title: title.trim(),
      content: content.trim(),
      tags: Array.isArray(tags) ? tags : [],
      mood: mood || 'Calm',
      date: date ? new Date(date) : new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Journal entry saved successfully!',
      data: journal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single journal entry details
 * @route   GET /api/journals/:id
 * @access  Private
 */
export const getJournalById = async (req, res, next) => {
  try {
    const journal = await Journal.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found' });
    }

    res.json({
      success: true,
      data: journal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update an existing journal entry
 * @route   PUT /api/journals/:id
 * @access  Private
 */
export const updateJournal = async (req, res, next) => {
  try {
    let journal = await Journal.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found' });
    }

    journal.title = req.body.title ? req.body.title.trim() : journal.title;
    journal.content = req.body.content ? req.body.content.trim() : journal.content;
    journal.tags = Array.isArray(req.body.tags) ? req.body.tags : journal.tags;
    journal.mood = req.body.mood || journal.mood;
    
    if (req.body.date) {
      journal.date = new Date(req.body.date);
    }

    const updatedJournal = await journal.save();

    res.json({
      success: true,
      data: updatedJournal
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a journal entry
 * @route   DELETE /api/journals/:id
 * @access  Private
 */
export const deleteJournal = async (req, res, next) => {
  try {
    const journal = await Journal.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!journal) {
      return res.status(404).json({ success: false, message: 'Journal entry not found' });
    }

    res.json({
      success: true,
      message: 'Journal entry deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};
