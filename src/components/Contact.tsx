"use client";

import React from "react";
import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { M3eButton } from "@m3e/react/button";
import { M3eShape } from "@m3e/react/shape";

function LinkedInIcon({ size = 18 }: { size?: number }) {
    return (
        <svg
            slot="icon"
            width={size}
            height={size}
            viewBox="0 0 382 382"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M347.445,0H34.555C15.471,0,0,15.471,0,34.555v312.889C0,366.529,15.471,382,34.555,382h312.889C366.529,382,382,366.529,382,347.444V34.555C382,15.471,366.529,0,347.445,0z M118.207,329.844c0,5.554-4.502,10.056-10.056,10.056H65.345c-5.554,0-10.056-4.502-10.056-10.056V150.403c0-5.554,4.502-10.056,10.056-10.056h42.806c5.554,0,10.056,4.502,10.056,10.056V329.844z M86.748,123.432c-22.459,0-40.666-18.207-40.666-40.666S64.289,42.1,86.748,42.1s40.666,18.207,40.666,40.666S109.208,123.432,86.748,123.432z M341.91,330.654c0,5.106-4.14,9.246-9.246,9.246H286.73c-5.106,0-9.246-4.14-9.246-9.246v-84.168c0-12.556,3.683-55.021-32.813-55.021c-28.309,0-34.051,29.066-35.204,42.11v97.079c0,5.106-4.139,9.246-9.246,9.246h-44.426c-5.106,0-9.246-4.14-9.246-9.246V149.593c0-5.106,4.14-9.246,9.246-9.246h44.426c5.106,0,9.246,4.14,9.246,9.246v15.655c10.497-15.753,26.097-27.912,59.312-27.912c73.552,0,73.131,68.716,73.131,106.472L341.91,330.654L341.91,330.654z" />
        </svg>
    );
}

function GitHubIcon({ size = 18 }: { size?: number }) {
    return (
        <svg
            slot="icon"
            width={size}
            height={size}
            viewBox="0 0 98 96"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M41.4395 69.3848C28.8066 67.8535 19.9062 58.7617 19.9062 46.9902C19.9062 42.2051 21.6289 37.0371 24.5 33.5918C23.2559 30.4336 23.4473 23.7344 24.8828 20.959C28.7109 20.4805 33.8789 22.4902 36.9414 25.2656C40.5781 24.1172 44.4062 23.543 49.0957 23.543C53.7852 23.543 57.6133 24.1172 61.0586 25.1699C64.0254 22.4902 69.2891 20.4805 73.1172 20.959C74.457 23.543 74.6484 30.2422 73.4043 33.4961C76.4668 37.1328 78.0937 42.0137 78.0937 46.9902C78.0937 58.7617 69.1934 67.6621 56.3691 69.2891C59.623 71.3945 61.8242 75.9883 61.8242 81.252L61.8242 91.2051C61.8242 94.0762 64.2168 95.7031 67.0879 94.5547C84.4102 87.9512 98 70.6289 98 49.1914C98 22.1074 75.9883 6.69539e-07 48.9043 4.309e-07C21.8203 1.92261e-07 -1.9479e-07 22.1074 -4.3343e-07 49.1914C-6.20631e-07 70.4375 13.4941 88.0469 31.6777 94.6504C34.2617 95.6074 36.75 93.8848 36.75 91.3008L36.75 83.6445C35.4102 84.2188 33.6875 84.6016 32.1562 84.6016C25.8398 84.6016 22.1074 81.1563 19.4277 74.7441C18.375 72.1602 17.2266 70.6289 15.0254 70.3418C13.877 70.2461 13.4941 69.7676 13.4941 69.1934C13.4941 68.0449 15.4082 67.1836 17.3223 67.1836C20.0977 67.1836 22.4902 68.9063 24.9785 72.4473C26.8926 75.2227 28.9023 76.4668 31.2949 76.4668C33.6875 76.4668 35.2187 75.6055 37.4199 73.4043C39.0469 71.7773 40.291 70.3418 41.4395 69.3848Z" />
        </svg>
    );
}

const Contact = () => {
    const t = useTranslations("Contact");

    return (
        <section
            id="contact"
            className="relative w-full overflow-hidden bg-[var(--md-sys-color-inverse-surface)] text-[var(--md-sys-color-inverse-on-surface)] py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 opacity-10"
                style={
                    {
                        "--m3e-shape-size": "240px",
                        "--m3e-shape-container-color":
                            "var(--md-sys-color-inverse-on-surface)",
                    } as React.CSSProperties
                }
            >
                <M3eShape name="8-leaf-clover" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col md:flex-row md:items-end justify-between gap-10">
                <div className="space-y-4 max-w-xl">
                    <h2 className="type-h2 text-[var(--md-sys-color-inverse-on-surface)]">
                        {t("title")}
                    </h2>
                    <p className="type-body text-[var(--md-sys-color-inverse-on-surface)]/80">
                        {t("description")}
                    </p>
                </div>

                <div
                    className="flex flex-wrap items-center gap-3"
                    style={
                        {
                            "--m3e-filled-button-container-color":
                                "var(--md-sys-color-inverse-on-surface)",
                            "--m3e-filled-button-label-text-color":
                                "var(--md-sys-color-inverse-surface)",
                            "--m3e-filled-button-icon-color":
                                "var(--md-sys-color-inverse-surface)",
                            "--m3e-outlined-button-label-text-color":
                                "var(--md-sys-color-inverse-on-surface)",
                            "--m3e-outlined-button-icon-color":
                                "var(--md-sys-color-inverse-on-surface)",
                            "--m3e-outlined-button-outline-color":
                                "color-mix(in srgb, var(--md-sys-color-inverse-on-surface) 38%, transparent)",
                            "--m3e-outlined-button-hover-state-layer-color":
                                "var(--md-sys-color-inverse-on-surface)",
                        } as React.CSSProperties
                    }
                >
                    <M3eButton
                        variant="filled"
                        size="medium"
                        href="mailto:mateusnavarro9@gmail.com"
                    >
                        <Mail
                            slot="icon"
                            size={18}
                            className="stroke-[2.2]"
                        />
                        <span>{t("emailMe")}</span>
                    </M3eButton>

                    <M3eButton
                        variant="outlined"
                        size="medium"
                        href="https://www.linkedin.com/in/mateus-navarro-910673298/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <LinkedInIcon size={17} />
                        <span>LinkedIn</span>
                    </M3eButton>

                    <M3eButton
                        variant="outlined"
                        size="medium"
                        href="https://github.com/MateusNavarro77"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <GitHubIcon size={17} />
                        <span>GitHub</span>
                    </M3eButton>
                </div>
            </div>
        </section>
    );
};

export default Contact;
