import React, { useRef, useState} from 'react';
import { useForm, ValidationError } from '@formspree/react';
import Modal from 'react-modal';

Modal.setAppElement('#root');

export default function ContactModal({ isOpen, onClose }) {
  const [state, handleSubmit, reset] = useForm("xqpbabwl")
  const handleClose = () => {
    reset();
    onClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}
      contentLabel='Report a bug'
      className='modal'
      overlayClassName='modal-overlay'
      shouldCloseOnOverlayClick={true}
    >
      <button
        type='button'
        className='modal-close'
        onClick={onClose}
        aria-label='Close report modal'
      >
        ❌
      </button>

      {state.succeeded ? (
        <p>Thanks for contacting BrainBash</p>
      ) : (
        <div>
        <h3>Contact Support</h3>
        <p>Do you have a question that somehow isn't covered in <b>Help & FAQs</b>? Maybe you have a suggestion or wanna report a bug? Well do I have news for you. Use this form to submit any feedback you may have, feel free to leave an email <i>if</i> you'd like a response and I'll do my very best to get back to you in a timely manner. </p>
        <div className='contact-form'>
          <form onSubmit={handleSubmit}>
            <label htmlFor='email'>
              Email
            </label>
            <input 
              id="email"
              type="email"
              name="email"
            />
            <ValidationError 
              prefix="Email"
              field="email"
              errors={state.errors}
            />
            <textarea 
              id="message"
              name="message"
              required
            />

            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />

            <button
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