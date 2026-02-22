import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const GRID_SIZE = 30;

const Icons = {
    Perplexity: () => (
        <svg height="1em" style={{ flex: 'none', lineHeight: 1 }} viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <title>Perplexity</title>
            <path d="M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z" fill="#22B8CD" fillRule="nonzero"></path>
        </svg>
    ),
    ChatGPT: () => (
        <svg fill="currentColor" fillRule="evenodd" height="1em" style={{ flex: 'none', lineHeight: 1 }} viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <title>OpenAI</title>
            <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z"></path>
        </svg>
    ),
    Claude: () => (
        <svg height="1em" style={{ flex: 'none', lineHeight: 1 }} viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <title>Claude</title>
            <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" fill="#D97757" fillRule="nonzero"></path>
        </svg>
    ),
    Gemini: () => (
        <svg height="1em" style={{ flex: 'none', lineHeight: 1 }} viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
            <title>Gemini</title>
            <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="#3186FF"></path>
            <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-fill-0)"></path>
            <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-fill-1)"></path>
            <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" fill="url(#lobe-icons-gemini-fill-2)"></path>
            <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-fill-0" x1="7" x2="11" y1="15.5" y2="12">
                    <stop stopColor="#08B962"></stop>
                    <stop offset="1" stopColor="#08B962" stopOpacity="0"></stop>
                </linearGradient>
                <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-fill-1" x1="8" x2="11.5" y1="5.5" y2="11">
                    <stop stopColor="#F94543"></stop>
                    <stop offset="1" stopColor="#F94543" stopOpacity="0"></stop>
                </linearGradient>
                <linearGradient gradientUnits="userSpaceOnUse" id="lobe-icons-gemini-fill-2" x1="3.5" x2="17.5" y1="13.5" y2="12">
                    <stop stopColor="#FABC12"></stop>
                    <stop offset=".46" stopColor="#FABC12" stopOpacity="0"></stop>
                </linearGradient>
            </defs>
        </svg>
    ),
    CentralNode: () => (
        <svg version="1.0" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink"
            width="64" height="64" viewBox="0 0 64 64" enableBackground="new 0 0 64 64" xmlSpace="preserve" className="w-12 h-12">
            <g>
                <path fill="#B4CCB9" d="M58,60c0,1.104-0.896,2-2,2H8c-1.104,0-2-0.896-2-2V48h52V60z" />
                <g>
                    <path fill="#394240" d="M56,0H8C5.789,0,4,1.789,4,4v56c0,2.211,1.789,4,4,4h48c2.211,0,4-1.789,4-4V4C60,1.789,58.211,0,56,0z
			 M58,60c0,1.104-0.896,2-2,2H8c-1.104,0-2-0.896-2-2V48h52V60z M58,46H6V4c0-1.104,0.896-2,2-2h48c1.104,0,2,0.896,2,2V46z"/>
                    <path fill="#394240" d="M51,58c1.657,0,3-1.344,3-3s-1.343-3-3-3s-3,1.344-3,3S49.343,58,51,58z M51,54c0.553,0,1,0.447,1,1
			s-0.447,1-1,1s-1-0.447-1-1S50.447,54,51,54z"/>
                    <path fill="#394240" d="M41,58c1.657,0,3-1.344,3-3s-1.343-3-3-3s-3,1.344-3,3S39.343,58,41,58z M41,54c0.553,0,1,0.447,1,1
			s-0.447,1-1,1s-1-0.447-1-1S40.447,54,41,54z"/>
                    <path fill="#394240" d="M31,58c1.657,0,3-1.344,3-3s-1.343-3-3-3s-3,1.344-3,3S29.343,58,31,58z M31,54c0.553,0,1,0.447,1,1
			s-0.447,1-1,1s-1-0.447-1-1S30.447,54,31,54z"/>
                    <path fill="#394240" d="M32,6c-9.941,0-18,8.059-18,18s8.059,18,18,18s18-8.059,18-18S41.941,6,32,6z M32,40
			c-8.837,0-16-7.163-16-16S23.163,8,32,8s16,7.163,16,16S40.837,40,32,40z"/>
                </g>
                <g>
                    <circle fill="#506C7F" cx="32" cy="24" r="16" />
                    <path fill="#506C7F" d="M56,2H8C6.896,2,6,2.896,6,4v42h52V4C58,2.896,57.104,2,56,2z M32,42c-9.941,0-18-8.059-18-18
			S22.059,6,32,6s18,8.059,18,18S41.941,42,32,42z"/>
                </g>
                <circle opacity="0.15" fill="#FFFFFF" cx="32" cy="24" r="16" />
                <circle fill="#F76D57" cx="41" cy="55" r="1" />
                <circle fill="#F9EBB2" cx="51" cy="55" r="1" />
                <circle fill="#45AAB8" cx="31" cy="55" r="1" />
            </g>
        </svg>
    )
};

interface ConnectionProps {
    start: { x: number; y: number };
    end: { x: number; y: number };
    delay?: number;
}

const Connection = ({ start, end, delay = 0 }: ConnectionProps) => {
    const path = `M ${start.x} ${start.y} C ${(start.x + end.x) / 2} ${start.y}, ${(start.x + end.x) / 2} ${end.y}, ${end.x} ${end.y}`;

    return (
        <motion.path
            d={path}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay, ease: "easeInOut" }}
        />
    );
};

interface NodeProps {
    x: number;
    y: number;
    children: React.ReactNode;
    delay?: number;
    glow?: boolean;
}

const Node = ({ x, y, children, delay = 0, glow = false }: NodeProps) => {
    return (
        <motion.div
            style={{ left: x, top: y }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay }}
        >
            {glow && (
                <motion.div
                    className="absolute inset-0 rounded-full bg-blue-400 blur-2xl opacity-40"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
            )}
            <div className="relative z-10 p-4 bg-white rounded-2xl border border-black/5 shadow-md hover:shadow-xl transition-shadow duration-300">
                {children}
            </div>
        </motion.div>
    );
};

export function FloatingUI() {
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

    useEffect(() => {
        const updateDimensions = () => {
            const container = document.getElementById('floating-ui-container');
            if (container) {
                setDimensions({
                    width: container.offsetWidth,
                    height: container.offsetHeight
                });
            }
        };
        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;

    const leftNodes = [
        { id: 'perplexity-l', icon: <Icons.Perplexity />, y: centerY - 150 },
        { id: 'claude-l', icon: <Icons.Claude />, y: centerY - 50 },
        { id: 'chatgpt-l', icon: <Icons.ChatGPT />, y: centerY + 50 },
        { id: 'gemini-l', icon: <Icons.Gemini />, y: centerY + 150 },
    ];

    const rightNodes = [
        { id: 'perplexity-r', icon: <Icons.Perplexity />, y: centerY - 150 },
        { id: 'claude-r', icon: <Icons.Claude />, y: centerY - 50 },
        { id: 'chatgpt-r', icon: <Icons.ChatGPT />, y: centerY + 50 },
        { id: 'gemini-r', icon: <Icons.Gemini />, y: centerY + 150 },
    ];

    const leftX = centerX - 250;
    const midX = centerX;
    const rightX = centerX + 250;

    return (
        <div id="floating-ui-container" className="relative w-full h-full bg-[#FDFDFD] overflow-hidden">
            {/* Prominent Dots Background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.08]"
                style={{
                    backgroundImage: `radial-gradient(circle, #000 1.5px, transparent 1.5px)`,
                    backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`
                }}
            />

            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Connections from left to center */}
                {leftNodes.map((node, i) => (
                    <Connection
                        key={`conn-left-${node.id}`}
                        start={{ x: leftX, y: node.y }}
                        end={{ x: midX, y: centerY }}
                        delay={0.5 + i * 0.1}
                    />
                ))}

                {/* Connections from center to right */}
                {rightNodes.map((node, i) => (
                    <Connection
                        key={`conn-right-${node.id}`}
                        start={{ x: midX, y: centerY }}
                        end={{ x: rightX, y: node.y }}
                        delay={1.5 + i * 0.1}
                    />
                ))}

                {/* Floating particles animation (Left to Center) */}
                <AnimatePresence>
                    {leftNodes.map((node, i) => (
                        <motion.circle
                            key={`particle-l-${node.id}`}
                            r="3"
                            fill="#3B82F6"
                            initial={{ offsetDistance: "0%", opacity: 0 }}
                            animate={{ offsetDistance: "100%", opacity: [0, 1, 0] }}
                            transition={{
                                duration: 2.5,
                                delay: 1.2 + i * 0.3,
                                repeat: Infinity,
                                repeatDelay: 0.5,
                                ease: "linear"
                            }}
                            style={{
                                offsetPath: `path("M ${leftX} ${node.y} C ${(leftX + midX) / 2} ${node.y}, ${(leftX + midX) / 2} ${centerY}, ${midX} ${centerY}")`
                            }}
                        />
                    ))}
                    {/* Floating particles animation (Center to Right) */}
                    {rightNodes.map((node, i) => (
                        <motion.circle
                            key={`particle-r-${node.id}`}
                            r="3"
                            fill="#3B82F6"
                            initial={{ offsetDistance: "0%", opacity: 0 }}
                            animate={{ offsetDistance: "100%", opacity: [0, 1, 0] }}
                            transition={{
                                duration: 2.5,
                                delay: 2.5 + i * 0.3,
                                repeat: Infinity,
                                repeatDelay: 0.5,
                                ease: "linear"
                            }}
                            style={{
                                offsetPath: `path("M ${midX} ${centerY} C ${(midX + rightX) / 2} ${centerY}, ${(midX + rightX) / 2} ${node.y}, ${rightX} ${node.y}")`
                            }}
                        />
                    ))}
                </AnimatePresence>
            </svg>

            {/* Nodes */}
            {leftNodes.map((node, i) => (
                <Node key={node.id} x={leftX} y={node.y} delay={i * 0.1}>
                    {node.icon}
                </Node>
            ))}

            {rightNodes.map((node, i) => (
                <Node key={node.id} x={rightX} y={node.y} delay={2 + i * 0.1}>
                    {node.icon}
                </Node>
            ))}

            <Node x={midX} y={centerY} delay={1.2} glow>
                <Icons.CentralNode />
            </Node>
        </div>
    );
}