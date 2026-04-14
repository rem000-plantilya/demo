'use client'
import { SignIn } from '@clerk/nextjs';
import React from 'react';

function SigninModal() {
  return (
    <>
      <button 
        className="btn btn-primary rounded-full"
        onClick={() => {
          const modal = document.getElementById('my_modal_1') as HTMLDialogElement;
          modal?.showModal();
        }}
      >
        Sign In
      </button>

      <dialog id="my_modal_1" className="modal">
        <div >
          {/* Clerk SignIn with hash routing (ideal for modals) */}
          <SignIn 
            routing="hash"           // Very important for modal usage
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "shadow-none border-0 rounded-none",
                header: "hidden",        // Optional: hide default header if you want clean look
              }
            }}
          />
        </div>

        {/* Click outside to close */}
        <div 
          className="modal-backdrop"
          onClick={() => {
            const modal = document.getElementById('my_modal_1') as HTMLDialogElement;
            modal?.close();
          }}
        />
      </dialog>
    </>
  );
}

export default SigninModal;