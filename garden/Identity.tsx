import { QuartzComponent } from "../quartz/components/types"
import { pathToRoot } from "../quartz/util/path"

const Identity: QuartzComponent = ({ fileData }) => (
  <div class="garden-identity">
    <a class="garden-owner" href="https://aleixsoler.com/">
      Aleix Soler <span aria-hidden="true">↗</span>
    </a>
    <a class="garden-name" href={pathToRoot(fileData.slug!)}>
      Digital garden
    </a>
  </div>
)

export default Identity
