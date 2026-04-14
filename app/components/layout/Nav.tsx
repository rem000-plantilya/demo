import React from 'react';
import { headers } from 'next/headers';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faContactCard, faHome, faInfo, faSignIn } from '@fortawesome/free-solid-svg-icons';
import { Show, SignIn, SignInButton, UserButton } from '@clerk/nextjs';
import { currentUser } from '@clerk/nextjs/server';
import Link from 'next/link';
import SigninModal from '../modal/SigninModal';

async function Nav() {
    const user = await currentUser();
    const isMobile = (await headers()).get('x-is-mobile');

    if (isMobile === 'true') {
        return (
            <div className="dock dock-lg">
                <Link href="/">
                    <FontAwesomeIcon icon={faHome} />
                    <span className="dock-label">Home</span>
                </Link>
                <Link href="/about" className="dock-active">
                    <FontAwesomeIcon icon={faInfo} />
                    <span className="dock-label">About</span>
                </Link>
                <Link href="/contacts">
                    <FontAwesomeIcon icon={faContactCard} />
                    <span className="dock-label">Contacts</span>
                </Link>
                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>
                            <FontAwesomeIcon icon={faSignIn} />
                            <span className="dock-label">Login</span>
                        </button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>
        );
    }

    // ==================== DESKTOP NAVBAR ====================
    return (
        <div className="navbar bg-base-100 shadow-sm px-60">
            <div className="navbar-start">
                <a className="btn btn-ghost text-xl">OpenStore</a>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/contacts">Contacts</Link></li>
                </ul>
            </div>

            <div className="navbar-end hidden md:flex gap-4">
                <Show when="signed-out">
                <SigninModal />
                </Show>

                <Show when="signed-in">
                    <UserButton />
                </Show>
            </div>
        </div>
    );

}

export default Nav;