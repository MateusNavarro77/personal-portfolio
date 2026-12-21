import { ImageResponse } from "next/og";

export const alt = "Mateus Navarro - Portfolio";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const isPt = locale === "pt-br";
    const role = isPt
        ? "Desenvolvedor de Software Mobile"
        : "Mobile Software Developer";
    const subtitle = isPt
        ? "Aplicativos limpos e escaláveis em Flutter, arquitetura limpa e CI/CD."
        : "Clean, scalable Flutter apps, layered architecture, and automated CI/CD.";

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#F2F5FA",
                    backgroundImage:
                        "radial-gradient(circle at 85% 20%, rgba(0, 87, 255, 0.12), transparent 45%), radial-gradient(circle at 15% 85%, rgba(0, 87, 255, 0.08), transparent 45%)",
                    padding: "48px",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        backgroundColor: "rgba(255, 255, 255, 0.92)",
                        border: "1px solid rgba(11, 18, 32, 0.12)",
                        borderRadius: "36px",
                        padding: "56px 64px",
                        boxShadow: "0 24px 60px rgba(11, 18, 32, 0.08)",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            width: "100%",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                fontSize: "22px",
                                fontWeight: 600,
                                color: "#0057FF",
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {role}
                        </div>

                        <div
                            style={{
                                display: "flex",
                                width: "44px",
                                height: "6px",
                                borderRadius: "999px",
                                backgroundColor: "#0057FF",
                            }}
                        />
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "18px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                fontSize: "78px",
                                fontWeight: 800,
                                color: "#0B1220",
                                letterSpacing: "-0.04em",
                                lineHeight: 0.98,
                            }}
                        >
                            Mateus Navarro
                        </div>

                        <div
                            style={{
                                display: "flex",
                                fontSize: "26px",
                                fontWeight: 400,
                                color: "#4A5568",
                                lineHeight: 1.4,
                                maxWidth: "880px",
                            }}
                        >
                            {subtitle}
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderTop: "1px solid rgba(11, 18, 32, 0.1)",
                            paddingTop: "24px",
                            width: "100%",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                fontSize: "20px",
                                fontWeight: 500,
                                color: "#4A5568",
                            }}
                        >
                            Flutter · Dart · Android · TypeScript · Spring Boot · Docker
                        </div>

                        <div
                            style={{
                                display: "flex",
                                fontSize: "20px",
                                fontWeight: 600,
                                color: "#0B1220",
                            }}
                        >
                            mateusnavarro77.vercel.app
                        </div>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
