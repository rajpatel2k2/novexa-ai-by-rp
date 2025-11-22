import ChatView from '@/components/custom/ChatView';
import CodeView from '@/components/custom/CodeView';
import React from 'react';

const Workspace = () => {
    return (
        <div className="min-h-screen bg-slate-950 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4755692e_1px,transparent_1px),linear-gradient(to_bottom,#4755692e_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-1/2 top-0 h-[500px] w-[1000px] -translate-x-1/2 bg-[radial-gradient(circle_400px_at_50%_300px,#6366f115,transparent)]" />
                <div className="absolute right-0 bottom-0 h-[400px] w-[600px] bg-[radial-gradient(circle_300px_at_100%_100%,#10b98110,transparent)]" />
            </div>

            {/* Content */}
            <div className='relative z-10 p-6 md:p-10'>
                <div className='grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-10'>
                    <ChatView />
                    <div className='col-span-1 md:col-span-3'>
                        <CodeView />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Workspace;