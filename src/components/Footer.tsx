'use client';

import React from 'react';

const socials = [
    {
        name: 'BEHANCE', url: 'https://www.behance.net/dev-shrimali', icon: (
            <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.969 16.927a2.561 2.561 0 0 0 1.901.677 2.501 2.501 0 0 0 1.531-.475c.362-.235.636-.584.779-.99h2.585a5.091 5.091 0 0 1-1.9 2.896 5.292 5.292 0 0 1-3.091.88 5.839 5.839 0 0 1-2.284-.433 4.871 4.871 0 0 1-1.723-1.211 5.657 5.657 0 0 1-1.08-1.874 7.057 7.057 0 0 1-.383-2.393c-.005-.8.129-1.595.396-2.349a5.313 5.313 0 0 1 5.088-3.604 4.87 4.87 0 0 1 2.376.563c.661.362 1.231.87 1.668 1.485a6.2 6.2 0 0 1 .943 2.133c.194.821.263 1.666.205 2.508h-7.699c-.063.79.184 1.574.688 2.187ZM6.947 4.084a8.065 8.065 0 0 1 1.928.198 4.29 4.29 0 0 1 1.49.638c.418.303.748.711.958 1.182.241.579.357 1.203.341 1.83a3.506 3.506 0 0 1-.506 1.961 3.726 3.726 0 0 1-1.503 1.287 3.588 3.588 0 0 1 2.027 1.437c.464.747.697 1.615.67 2.494a4.593 4.593 0 0 1-.423 2.032 3.945 3.945 0 0 1-1.163 1.413 5.114 5.114 0 0 1-1.683.807 7.135 7.135 0 0 1-1.928.259H0V4.084h6.947Zm-.235 12.9c.308.004.616-.029.916-.099a2.18 2.18 0 0 0 .766-.332c.228-.158.411-.371.534-.619.142-.317.208-.663.191-1.009a2.08 2.08 0 0 0-.642-1.715 2.618 2.618 0 0 0-1.696-.505h-3.54v4.279h3.471Zm13.635-5.967a2.13 2.13 0 0 0-1.654-.619 2.336 2.336 0 0 0-1.163.259 2.474 2.474 0 0 0-.738.62 2.359 2.359 0 0 0-.396.792c-.074.239-.12.485-.137.734h4.769a3.239 3.239 0 0 0-.679-1.785l-.002-.001Zm-13.813-.648a2.254 2.254 0 0 0 1.423-.433c.399-.355.607-.88.56-1.413a1.916 1.916 0 0 0-.178-.891 1.298 1.298 0 0 0-.495-.533 1.851 1.851 0 0 0-.711-.274 3.966 3.966 0 0 0-.835-.073H3.241v3.631h3.293v-.014ZM21.62 5.122h-5.976v1.527h5.976V5.122Z" />
            </svg>
        )
    },
    {
        name: 'DRIBBBLE', url: 'https://dribbble.com/dev-shrimali', icon: (
            <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
            </svg>
        )
    },
    {
        name: 'GITHUB', url: 'https://github.com/DevShrimali', icon: (
            <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.73.084-.73 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
        )
    },
    {
        name: 'YOUTUBE', url: 'https://www.youtube.com/@dev-shrimali', icon: (
            <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
        )
    },
    {
        name: 'LINKEDIN', url: 'https://www.linkedin.com/in/dev-shrimali/', icon: (
            <svg className="w-3 h-3 md:w-4 md:h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" /></svg>
        )
    },
];

export default function Footer() {
    return (
        <footer id="connect" className="relative w-full min-h-[70vh] md:min-h-[80vh] bg-[#050505] z-[110] mt-0 flex flex-col items-center justify-between p-0 border-t border-white/10">
            <div className="w-full mx-auto flex-1 flex flex-col justify-between px-8 md:px-16 pt-16 md:pt-24 pb-12">
                <div>
                    {/* Top Content Row */}
                    <div className="flex flex-col md:flex-row justify-between w-full items-start mb-16 font-mono text-[12px] text-[#f5f5f5]/90 uppercase leading-snug gap-8">
                        <div className="flex flex-col gap-1">
                            <p>THE DARKNESS</p>
                            <p>IS WHERE</p>
                            <p>LIGHT IS BORN</p>
                            <p>EMPTINESS</p>
                            <p>CREATES SPACE</p>
                            <p>FOR HEALING</p>
                        </div>

                        <div className="flex flex-col gap-1 text-left md:text-right max-w-full md:max-w-[40%]">
                            <p>CREATIVITY FLOWS THROUGH</p>
                            <p>INFINITE PATHWAYS</p>
                            <p>CONSCIOUSNESS EXPANDS</p>
                            <p>INTO BOUNDLESS REALMS</p>
                            <p>OF LIGHT AND POSSIBILITY</p>
                            <p>WHERE HEALING BECOMES ART</p>
                        </div>
                    </div>

                    {/* Socials Link Row */}
                    <div className="w-full border-t border-white/10 pt-10 pb-16">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-y-6 font-mono text-[10px] md:text-xs tracking-widest text-[#f5f5f5]/60">
                            {socials.map((social, index) => (
                                <React.Fragment key={social.name}>
                                    <a
                                        href={social.url}
                                        className="flex items-center gap-2 hover:text-[#f5f5f5] transition-colors duration-300"
                                    >
                                        <span className="opacity-50">{social.icon}</span>
                                        <span>{social.name}</span>
                                    </a>
                                    {index < socials.length - 1 && <span className="mx-3 md:mx-6 opacity-20">|</span>}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="w-full flex justify-center md:justify-start">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#f5f5f5]/30">
                            © 2026 Dev Shrimali. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Big Dev.UX Text Graphic */}
                <div className="w-full flex justify-start items-center overflow-hidden pt-12">
                    <h1 className="text-[16vw] md:text-[20vw] leading-[0.8] font-mono font-bold tracking-tighter text-[#f5f5f5] select-none whitespace-nowrap opacity-90">
                        Dev.UX
                    </h1>
                </div>
            </div>
        </footer>
    );
}
