'use client'
import { useState } from 'react';

const Feedback = () => {
  const [feedback, setFeedback] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (feedback.trim() === '') return;

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    const storedUser = localStorage.getItem('user');
    let username = 'Anonymous';
    let email = '';

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        username = parsedUser.username || 'Anonymous';
        email = parsedUser.email || '';
      } catch {
        console.warn('Invalid user data in localStorage');
      }
    }

    try {
      const response = await fetch('https://bookflow-apis.onrender.com/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, message: feedback }),
      });

      const data = await response.json();

      if (response.ok && data.message) {
        setSuccessMsg('Thank you for your feedback!');
        setFeedback('');
        setTimeout(() => setSuccessMsg(''), 3000);
      } else if (data.error) {
        setErrorMsg(data.error || 'Failed to submit feedback.');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap justify-center items-center gap-10 min-h-[90vh] p-5 box-border text-white">
        {/* Profile Card */}
        

        {/* Feedback Form */}
        <div className="bg-[#1A1A1D] rounded-xl p-8 max-w-[400px] w-full shadow-lg">
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <h2 className="text-white text-center text-2xl mb-5">Submit Your Feedback</h2>

            {successMsg && <p className="text-green-500 text-center mb-4">{successMsg}</p>}
            {errorMsg && <p className="text-red-500 text-center mb-4">{errorMsg}</p>}

            <label htmlFor="feedback" className="text-gray-400 font-medium mb-2">
              Your Feedback
            </label>
            <textarea
              id="feedback"
              placeholder="Write your feedback..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={6}
              required
              className="w-full p-3 mb-4 rounded-lg border border-[#2E2E2E] bg-[#0D0D0D] text-white placeholder-gray-400 resize-vertical"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-purple-900 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors disabled:opacity-70"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Feedback;
