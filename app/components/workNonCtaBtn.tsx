const WorkNonCtaBtn = ({ data, bgC }: { data: string, bgC: string }) => {
    return (
        <div className="flex items-center gap-2 w-fit py-1 px-2 rounded-full"
            style={{ backgroundColor: bgC }}
        >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-liveBlink" />
            <p className="text-sm text-black">{data}</p>
        </div>
    )
}

export default WorkNonCtaBtn