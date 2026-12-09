import { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

export default function ContactModal({ isOpen, onClose }) {
  const [state, handleSubmit, reset] = useForm("xqpbabwl")
  const [contactName, setContactName] = useState('');
  const handleClose = () => {
    reset();
    setContactName('');
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      contentLabel='Contact BrainBash'
      className='modal'
      overlayClassName='modal-overlay'
      shouldCloseOnOverlayClick={true}
    >
      <button
        type='button'
        className='modal-close'
        onClick={handleClose}
        aria-label='Close contact form'
      >
        ❌
      </button>

      {state.succeeded ? (
        <p>Thanks {contactName ? contactName + "," : ""} for contacting BrainBash!</p>
      ) : (
        <div>
        <h3>Contact Support</h3>
        <p>Do you have a question that somehow isn't covered in <b>Help & FAQs</b>? Maybe you have a suggestion or wanna report a bug? Well do I have news for you. Use this form to submit any feedback you may have, feel free to leave your name and email <i>if</i> you'd like a response and I'll do my very best to get back to you in a timely manner. </p>
        <div className='contact-form'>
          <form onSubmit={handleSubmit}>
            <label 
              htmlFor='name'
              className='fs-name'
            >
              Name
            </label>
            <input
              id='name' 
              type="text" 
              className='fs-name'
              name='name'
              placeholder=' optional'
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
            />

            <label 
              htmlFor='email'
              className='fs-email'
            >
              Email
            </label>
            <input 
              id="email"
              className='fs-email'
              type="email"
              name="email"
              placeholder=' optional'
            />
            <ValidationError 
              prefix="Email"
              field="email"
              errors={state.errors}
            />

            <label 
              htmlFor="message"
              className='fs-message'
            >
              Message
            </label>
            <textarea 
              id="message"
              className='fs-message'
              name="message"
              placeholder=' Type your message here'
              required
            />

            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />

            <button
              className='replay'
              type="submit"
              disabled={state.submitting}
            >
              Submit
            </button>
          </form>
        </div>
      </div>  
      )}  
    </Modal>
  );
}