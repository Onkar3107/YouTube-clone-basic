interface VideoCardProps {
  image: string;
  thumbImg: string;
  title: string;
  owner: string;
  views: number;
  timestamp: string;
}


export function VideoCard(props: VideoCardProps) {
  return (
    <div className="p-3">
      <img src={props.image} alt="" className="rounded-lg"/>
      <div className="grid grid-cols-12 pt-2 pl-2">
        <div className="col-span-1">
          <img src={props.thumbImg} alt="" className="rounded-full" />
        </div>
        <div className="col-span-11 pl-4">
          <div className=" text-bold">
            {props.title}
          </div>
          <div className="text-gray-400 text-base">{props.owner}</div>
          <div className="text-gray-400 text-base"> {props.views}M views | {props.timestamp}</div>
        </div>
      </div>
    </div>
  );
}
